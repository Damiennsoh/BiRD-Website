'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MobileNav } from './MobileNav';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About us' },
  { href: '/programs', label: 'Programmes' },
  { href: '/projects', label: 'Projects' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/resources', label: 'Resources' },
  { href: '/contact', label: 'Contact us' },
];

export function Header({ isAdmin }: { isAdmin: boolean }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const adminLink = {
    href: isAdmin ? '/admin/dashboard' : '/admin/login',
    label: isAdmin ? 'Admin' : 'Login',
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100">
        <div className="container-custom flex items-center justify-between h-20">
          <Link href="/" className="flex flex-col items-center text-center">
            <span className="font-display font-bold text-birds-green-dark text-base leading-none">BiRDS</span>
            <Image
              src="/images/birds-logo.png"
              alt="BiRDS — Basic Ideas for Rural Development and Sustainability"
              width={48}
              height={64}
              priority
              className="h-8 w-auto object-contain"
            />
            <span className="text-[8px] font-semibold uppercase tracking-wide text-gray-500 leading-tight max-w-[150px]">
              Basic Ideas for Rural Development and Sustainability
            </span>
          </Link>

          <nav className="hidden xl:flex items-center gap-4">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-gray-700 hover:text-birds-green font-medium transition">
                {link.label}
              </Link>
            ))}
            <Link
              href={adminLink.href}
              className="rounded-lg border-2 border-birds-green px-3 py-2 text-sm font-semibold text-birds-green transition hover:bg-birds-green hover:text-white"
            >
              {adminLink.label}
            </Link>
            <Link href="/get-involved" className="btn-gold px-5 py-2.5 text-sm">Partner with us</Link>
            <Link href="/donate" className="btn-primary px-5 py-2.5 text-sm">Donate</Link>
          </nav>

          <Link
            href={adminLink.href}
            className="xl:hidden rounded-md border-2 border-birds-green px-3 py-2 text-sm font-semibold text-birds-green transition hover:bg-birds-green hover:text-white"
          >
            {adminLink.label}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="xl:hidden p-2"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      <MobileNav
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={navLinks}
      />
    </>
  );
}
