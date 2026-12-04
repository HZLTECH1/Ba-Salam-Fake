'use client'

import { useState } from 'react'
import Link from 'next/link'

const navLinks = [
  { title: 'محصولات', href: '/products' },
  { title: 'تولیدکنندگان', href: '/producers' },
  { title: 'درباره ما', href: '/about' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="border-b border-[var(--ink)]/15">
      <div className="mx-auto flex w-[92%] max-w-6xl items-center justify-between py-4">
        <Link href="/" className="font-[family-name:var(--font-display)] text-3xl text-[var(--leaf)]">
          باسلام فیک
        </Link>

        <nav aria-label="منوی اصلی" className="hidden gap-8 text-[15px] font-medium md:flex">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-[var(--pomegranate)]">
              {l.title}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-5 text-[15px] font-medium">
          <Link href="/cart" className="hover:text-[var(--pomegranate)]">
            سبد خرید <span className="text-[var(--pomegranate)]">(۰)</span>
          </Link>
          <Link href="/login" className="hidden hover:text-[var(--pomegranate)] sm:block">
            ورود
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="md:hidden"
          >
            {open ? 'بستن' : 'منو'}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="منوی موبایل" className="border-t border-[var(--ink)]/15 md:hidden">
          <ul className="mx-auto w-[92%] max-w-6xl divide-y divide-[var(--ink)]/10">
            {[...navLinks, { title: 'ورود', href: '/login' }].map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} className="block py-3 font-medium">
                  {l.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}