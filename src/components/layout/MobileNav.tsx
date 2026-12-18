import Link from 'next/link';
import { cn } from '@/lib/utils';

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  links: { href: string; label: string }[];
}

export function MobileNav({ open, onClose, links }: MobileNavProps) {
  return (
    <div className={cn('xl:hidden fixed inset-0 top-20 bg-white z-40 transition-transform', open ? 'translate-x-0' : 'translate-x-full')}>
      <nav className="flex flex-col p-6 gap-4">
        {links.map((link) => (
          <Link key={link.href} href={link.href} onClick={onClose} className="text-lg font-medium py-3 border-b border-gray-100">
            {link.label}
          </Link>
        ))}
        <Link href="/get-involved" onClick={onClose} className="btn-gold mt-4 text-center">
          Partner with us
        </Link>
        <Link href="/donate" onClick={onClose} className="btn-primary text-center">
          Donate Now
        </Link>
      </nav>
    </div>
  );
}
