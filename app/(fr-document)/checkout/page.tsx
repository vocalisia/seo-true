import { Suspense } from 'react'
import Payment from './payment'
export const metadata = {title:'Paiement sécurisé — SEO-True',robots:{index:false,follow:false},alternates:{canonical:'https://seo-true.com/checkout'}}
export default function Page(){return <Suspense fallback={<p role="status">Chargement du paiement…</p>}><Payment /></Suspense>}
