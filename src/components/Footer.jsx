import { Link } from 'react-router-dom'
import Logo from './Logo'
import { LOGIN_URL, SIGNUP_URL, CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF } from '../config'

const cols = [
  ['Our Offerings', [['Platform', '/platform'], ['Services', '/services'], ['Features', '/features'], ['Pricing', '/pricing']]],
  ['Explore', [['Solutions', '/solutions'], ['How it works', '/how-it-works'], ['FAQ', '/faq']]],
  ['Company', [['About us', '/about'], ['Contact', '/contact']]],
]

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-ink/10 bg-surface-900/50">
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-8 py-10 text-center sm:grid-cols-3 sm:gap-10 sm:py-14 sm:text-left md:grid-cols-5">
        <div className="col-span-2 min-w-0 sm:col-span-3 md:col-span-2">
          <div className="flex justify-center sm:justify-start"><Logo /></div>
          <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed text-neutral-400 sm:mx-0">AI chatbots and messaging automation for businesses.</p>
          <div className="mt-3 flex flex-col items-center gap-2 text-sm leading-relaxed text-neutral-100 sm:items-start">
            <a href={`mailto:${CONTACT_EMAIL}`} className="break-all hover:underline">{CONTACT_EMAIL}</a>
            <a href={CONTACT_PHONE_HREF} className="hover:underline">{CONTACT_PHONE}</a>
          </div>
        </div>
        {cols.map(([h, links]) => (
          <div key={h} className={`min-w-0 ${h === 'Company' ? 'col-span-2 sm:col-span-1' : ''}`}>
            <h3 className="mb-3 text-sm font-semibold leading-6 sm:mb-4">{h}</h3>
            <ul className="space-y-2.5 text-sm leading-6">{links.map(([l, to]) => <li key={to}><Link to={to} className="inline-block text-neutral-400 hover:text-ink">{l}</Link></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="container-x flex flex-col items-center justify-between gap-4 border-t border-ink/10 py-6 text-center text-sm leading-relaxed text-neutral-500 sm:flex-row sm:text-left">
        <p>© {new Date().getFullYear()} ChatBotz. All rights reserved.</p>
        <div className="flex gap-5"><a href={LOGIN_URL} className="hover:text-ink">Login</a><a href={SIGNUP_URL} className="hover:text-ink">Get started</a></div>
      </div>
    </footer>
  )
}
