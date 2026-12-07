export const dynamic = 'force-dynamic'
import Stripe from 'stripe'
import { db } from '@/lib/db'
const LEGACY_PRICES = new Set(["price_1TINUfBJD1Ga5lmqlnbCnErx","price_1TINUfBJD1Ga5lmqjXEWR6Md","price_1TINUgBJD1Ga5lmqjmOrwNYb","price_1TINUhBJD1Ga5lmqo3NGmWf8","price_1TaLcmBJD1Ga5lmqX3CqmKgE","price_1TaLciBJD1Ga5lmq2I19uVs6","price_1TaLcdBJD1Ga5lmqPNtRWOeE","price_1TaLcaBJD1Ga5lmqEtnZxBIr","price_1TINUdBJD1Ga5lmqxZyCfezA","price_1TINUeBJD1Ga5lmqIsL6Ml01","price_1TINUeBJD1Ga5lmqlLktfK8r","price_1TINUhBJD1Ga5lmqTi1ySHEI","price_1TINUiBJD1Ga5lmqSSLBBIUQ","price_1TINUiBJD1Ga5lmqiTFTSX5f","price_1TINUkBJD1Ga5lmqbO95NWtQ","price_1TINUkBJD1Ga5lmqWAzJxRrw","price_1TINUjBJD1Ga5lmqvbjW63Po","price_1TINUlBJD1Ga5lmqw2CVlDx6","price_1TINUlBJD1Ga5lmqIgCdj8wL","price_1TINUmBJD1Ga5lmqjmMfjKN1","price_1TINUnBJD1Ga5lmqSrg70tEJ","price_1Tb1prBJD1Ga5lmqaGyvgQRU","price_1Tb1psBJD1Ga5lmqWK1l23CW","price_1Tb1psBJD1Ga5lmq7Ga4PgZc","price_1Tb1ptBJD1Ga5lmqJkFmeDK4","price_1Tb1ptBJD1Ga5lmqhWxxq55W","price_1Tb1ptBJD1Ga5lmqrRim4xKA","price_1Tb1puBJD1Ga5lmq2QpYQCTs"])
const PRICE_TO_PLAN: Record<string,'STARTER'|'PRO'|'AGENCY'> = {[process.env.STRIPE_STARTER_PRICE_ID || '']:'STARTER',[process.env.STRIPE_PRO_PRICE_ID || '']:'PRO',[process.env.STRIPE_AGENCY_PRICE_ID || '']:'AGENCY'}
function escape(value: unknown){return String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!))}
export async function POST(request:Request){
 if(!process.env.STRIPE_SECRET_KEY||!process.env.STRIPE_WEBHOOK_SECRET)return Response.json({error:'Payment notifications unavailable'},{status:503})
 const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)
 let event:Stripe.Event
 try{event=stripe.webhooks.constructEvent(await request.text(),request.headers.get('stripe-signature')||'',process.env.STRIPE_WEBHOOK_SECRET)}catch{return Response.json({error:'Invalid signature'},{status:400})}
 if(!['checkout.session.completed','checkout.session.async_payment_succeeded'].includes(event.type))return Response.json({received:true})
 const session=event.data.object as Stripe.Checkout.Session
 if(session.payment_status!=='paid'||(session.metadata?.site&&session.metadata.site!=='seo-true.com'))return Response.json({received:true})
 try{
  const items=await stripe.checkout.sessions.listLineItems(session.id,{limit:100})
  const own=session.metadata?.site==='seo-true.com'||(!session.metadata?.site&&items.data.length>0&&items.data.every(item=>!!item.price?.id&&LEGACY_PRICES.has(item.price.id)))
  if(!own)return Response.json({received:true})
  const email=session.customer_email||session.customer_details?.email
  if(!email||!process.env.RESEND_API_KEY||!process.env.PORTFOLIO_FORM_FROM)throw Error('Receipt unavailable')
  const plan=items.data[0]?.price?.id?PRICE_TO_PLAN[items.data[0].price.id]:undefined
  if(plan){
   const customer=typeof session.customer==='string'?session.customer:null
   const where=session.metadata?.userId?{id:session.metadata.userId}:customer?{stripeCustomerId:customer}:{email}
   try{await db.user.update({where,data:{plan}})}catch(error){if((error as {code?:string}).code!=='P2025')throw error}
  }
  const total=new Intl.NumberFormat(session.locale==='en'?'en':'fr',{style:'currency',currency:(session.currency||'eur').toUpperCase()}).format((session.amount_total||0)/100)
  const details=Object.entries(session.metadata||{}).filter(([key])=>['company','website','niche','cities','keywords','topics','audience','articleLang'].includes(key)).map(([key,value])=>'<p>'+escape(key)+' : '+escape(value)+'</p>').join('')
  const receipt='<h1>Paiement confirmé — SEO-True</h1><ul>'+items.data.map(item=>'<li>'+escape(item.quantity)+' × '+escape(item.description)+'</li>').join('')+'</ul><p>Total : '+escape(total)+'</p><p>Référence : '+escape(session.id)+'</p>'
  const owner=process.env.OWNER_NOTIFICATION_EMAIL||'lidychic3@gmail.com'
  for(const [kind,to,html]of [['customer',email,receipt],['owner',owner,receipt+details]]){
   const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':'seo-true.com:'+session.id+':'+kind},body:JSON.stringify({from:process.env.PORTFOLIO_FORM_FROM,to:[to],subject:'Paiement confirmé — SEO-True — '+total,html}),signal:AbortSignal.timeout(15000)})
   if(!response.ok)throw Error('Mail provider failed')
  }
  return Response.json({received:true})
 }catch{return Response.json({error:'Confirmation pending; retry required'},{status:502})}
}
