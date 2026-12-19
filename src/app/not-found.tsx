import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return <main id="main" className="not-found"><span className="eyebrow"><i/>404 · PAGE NOT FOUND</span><h1>This page isn’t in our plans.</h1><p>The address may have changed, or the page may no longer be available.</p><Link className="button button-blue" href="/"><ArrowLeft size={16}/> Return to the homepage</Link></main>
}
