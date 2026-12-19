'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, Mail, Images, Megaphone, CircleDollarSign, Settings, Home, LogOut, Star } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { toast } from 'sonner';

const links = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/messages', label: 'Messages', icon: Mail },
  { href: '/admin/donations', label: 'Donations', icon: CircleDollarSign },
  { href: '/admin/campaigns', label: 'Campaigns', icon: Megaphone },
  { href: '/admin/assets', label: 'Gallery & Resources', icon: Images },
  { href: '/admin/featured', label: 'Homepage Features', icon: Star },
  { href: '/admin/settings', label: 'Site Settings', icon: Settings },
];

export function AdminSidebar() {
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
    <aside className="fixed inset-y-0 left-0 w-64 bg-birds-green-dark text-white hidden md:block">
      <div className="p-6 border-b border-white/10">
        <div className="font-display font-bold text-xl">BiRDS Admin</div>
      </div>
      <nav className="p-4 space-y-1">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${pathname === link.href ? 'bg-white/10' : 'hover:bg-white/5'}`}>
            <link.icon size={20} /> {link.label}
          </Link>
        ))}
      </nav>
      <div className="absolute inset-x-4 bottom-4 flex flex-col gap-2">
        <Link
          href="/"
          className="flex items-center justify-center gap-2 rounded-lg bg-birds-gold px-4 py-3 font-semibold text-birds-green-dark transition hover:bg-yellow-500"
        >
          <Home size={18} /> View Website
        </Link>
        <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 w-full text-left">
          <LogOut size={20} /> Sign Out
        </button>
      </div>
    </aside>
  );
}
