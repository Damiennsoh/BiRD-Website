'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, Mail, Images, Megaphone, CircleDollarSign, Settings, Home, LogOut, Star } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const links = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/messages', label: 'Messages', icon: Mail },
  { href: '/admin/donations', label: 'Donations', icon: CircleDollarSign },
  { href: '/admin/campaigns', label: 'Campaigns', icon: Megaphone },
  { href: '/admin/assets', label: 'Media', icon: Images },
  { href: '/admin/featured', label: 'Homepage', icon: Star },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
];

export function AdminMobileNav() {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success('Signed out.');
    router.push('/admin/login');
    router.refresh();
  };

  return (
    <div className="md:hidden sticky top-0 z-40 bg-birds-green-dark text-white">
      <div className="flex items-center justify-between px-4 py-3">
        <span className="font-display font-bold">BiRDS Admin</span>
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-1 rounded-md bg-birds-gold px-2.5 py-1.5 text-sm font-semibold text-birds-green-dark hover:bg-yellow-500"
          >
            <Home size={15} /> View Site
          </Link>
          <button onClick={handleLogout} className="flex items-center gap-1 text-sm text-gray-200 hover:text-white">
            <LogOut size={16} /> Sign out
          </button>
        </div>
      </div>
      <nav className="flex gap-1 px-2 pb-2 overflow-x-auto">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm whitespace-nowrap',
              pathname === link.href ? 'bg-white/15' : 'hover:bg-white/10'
            )}
          >
            <link.icon size={15} /> {link.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
