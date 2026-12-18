'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MobileNav } from './MobileNav';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/programs', label: 'Programs' },
  { href: '/projects', label: 'Projects' },
  { href: '/get-involved', label: 'Get Involved' },
  { href: '/contact', label: 'Contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100">
      <div className="container-custom flex items-center justify-between h-20">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/images/birds-logo.png"
            alt="BiRDS — Basic Ideas for Rural Development and Sustainability"
            width={48}
            height={64}
            priority
            className="h-14 w-auto object-contain"
          />
          <div>
            <div className="font-display font-bold text-birds-green-dark text-lg leading-tight">BiRDS</div>
            <div className="text-xs text-gray-500 leading-tight">Rural Development</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-gray-700 hover:text-birds-green font-medium transition">
              {link.label}
            </Link>
          ))}
          <Link href="/donate" className="btn-primary">Donate</Link>
        </nav>

        <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2">
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} links={navLinks} />
    </header>
  );
}
