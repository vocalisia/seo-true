'use client'
import {useEffect,useRef,useState} from 'react'
import {useSearchParams} from 'next/navigation'
import Script from 'next/script'
type Checkout = {mount:(node:HTMLElement)=>void;destroy:()=>void}
type StripeClient = {initEmbeddedCheckout:(options:{clientSecret:string;onComplete:()=>void})=>Promise<Checkout>}
const OFFERS: Record<string,string> = {"scale":"price_1TaLcmBJD1Ga5lmqX3CqmKgE","growth":"price_1TaLciBJD1Ga5lmq2I19uVs6","boost":"price_1TaLcdBJD1Ga5lmqPNtRWOeE","starter":"price_1TaLcaBJD1Ga5lmqEtnZxBIr"}
export default function Payment(){
 const query=useSearchParams(),id=query.get('session_id'),offer=query.get('offer'),lang=query.get('lang')||'fr'
 const copies:Record<string,{title:string;error:string;pending:string;paid:string;continue:string;back:string}>={
 fr:{title:'Paiement sécurisé',error:'Le paiement ne peut pas être chargé. Revenez à votre commande pour réessayer.',pending:'Le paiement est en cours de traitement.',paid:'Paiement confirmé',continue:'Continuer',back:'Revenir aux offres'},
 en:{title:'Secure payment',error:'Payment could not load. Return to your order and try again.',pending:'Payment is processing.',paid:'Payment confirmed',continue:'Continue',back:'Back to plans'},
 de:{title:'Sicher bezahlen',error:'Die Zahlung konnte nicht geladen werden. Bitte versuchen Sie es erneut.',pending:'Die Zahlung wird verarbeitet.',paid:'Zahlung bestätigt',continue:'Weiter',back:'Zurück zu den Angeboten'},
 nl:{title:'Veilig betalen',error:'De betaling kon niet worden geladen. Ga terug en probeer het opnieuw.',pending:'De betaling wordt verwerkt.',paid:'Betaling bevestigd',continue:'Doorgaan',back:'Terug naar de abonnementen'}}
 const t=copies[lang]||copies.fr
 const [ready,setReady]=useState(false),[error,setError]=useState(''),[paid,setPaid]=useState(false),[dashboard,setDashboard]=useState(false)
 const target=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  if(!ready)return
  let disposed=false,checkout:Checkout|undefined
  const controller=new AbortController()
  async function load(){try{
   let sessionId=id
   if(!sessionId&&offer&&OFFERS[offer]){
    const res=await fetch('/api/checkout/public',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({priceId:OFFERS[offer],lang}),signal:controller.signal})
    const result=await res.json();if(!res.ok||!result.url)throw Error('Payment unavailable')
    window.location.replace(new URL(result.url).pathname+new URL(result.url).search);return
   }
   if(!sessionId)throw Error('Choisissez une offre depuis le site.')
   async function status(){const res=await fetch('/api/checkout/session?session_id='+encodeURIComponent(sessionId!),{cache:'no-store',signal:controller.signal});const result=await res.json();if(!res.ok)throw Error('Paiement indisponible. Revenez à votre commande.');return result}
   const session=await status();if(disposed)return
   setDashboard(session.dashboard)
   if(session.paid){setPaid(true);return}
   if(session.pending){setError(t.pending);return}
   if(session.expired||!session.clientSecret)throw Error('Cette session a expiré. Revenez à votre commande.')
   const factory=(window as unknown as {Stripe:(key:string)=>StripeClient}).Stripe
   checkout=await factory(session.publishableKey).initEmbeddedCheckout({clientSecret:session.clientSecret,onComplete:async()=>{try{const result=await status();if(!disposed){setPaid(result.paid);if(!result.paid)setError(t.pending)}}catch{if(!disposed)setError(t.error)}}})
   if(disposed){checkout.destroy();return}if(target.current)checkout.mount(target.current)
  }catch{if(!disposed)setError(t.error)}}
  void load();return()=>{disposed=true;controller.abort();checkout?.destroy()}
 },[ready,id,offer,lang])
 return <main style={{maxWidth:1100,width:'100%',margin:'0 auto',padding:'24px 16px',boxSizing:'border-box',minWidth:0,color:'#f8fafc',fontFamily:'Arial, sans-serif'}}>
  <style>{'.wa-float-btn{display:none!important}'}</style>
  <Script src="https://js.stripe.com/clover/stripe.js" onReady={()=>setReady(true)} onError={()=>setError(t.error)} />
  <a href="/" style={{color:'#93c5fd'}}>SEO-True</a><h1>{t.title}</h1>
  {paid?<section role="status"><h2>{t.paid}</h2><a style={{color:'#93c5fd'}} href={dashboard?'/dashboard':'/'}>{t.continue}</a></section>:<>
   {error&&<p role={error===t.pending?'status':'alert'}>{error}</p>}<div ref={target} style={{width:'100%',minWidth:0}} />
   <a href="/#pricing" style={{color:'#93c5fd'}}>{t.back}</a></>}
 </main>
}
