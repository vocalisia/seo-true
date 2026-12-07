import { NextRequest } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { db } from '@/lib/db'
import Stripe from 'stripe'
export const dynamic = 'force-dynamic'
export async function GET(req: NextRequest) {
 const id = req.nextUrl.searchParams.get('session_id') || ''
 if (!/^cs_(live|test)_[a-zA-Z0-9]+$/.test(id)) return Response.json({error:'Invalid session'},{status:400})
 if (!process.env.STRIPE_SECRET_KEY || !process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY) return Response.json({error:'Payment unavailable'},{status:503})
 try {
  const session = await new Stripe(process.env.STRIPE_SECRET_KEY).checkout.sessions.retrieve(id)
  if (session.metadata?.site !== 'seo-true.com') return Response.json({error:'Session unavailable'},{status:404})
  if (session.metadata.userId) {
   const {userId} = await auth()
   if (!userId) return Response.json({error:'Authentication required'},{status:401})
   const user = await db.user.findUnique({where:{clerkId:userId},select:{id:true}})
   if (user?.id !== session.metadata.userId) return Response.json({error:'Session unavailable'},{status:404})
  }
  return Response.json({paid:session.payment_status==='paid',pending:session.status==='complete'&&session.payment_status!=='paid',expired:session.status==='expired',clientSecret:session.status==='open'?session.client_secret:undefined,publishableKey:process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,dashboard:!!session.metadata.userId},{headers:{'Cache-Control':'no-store'}})
 } catch { return Response.json({error:'Session unavailable'},{status:404}) }
}
