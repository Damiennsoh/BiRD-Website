import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';
import { getSiteSettings } from '@/lib/settings';

export async function Footer() {
  const s = await getSiteSettings();
  const address = s.address || 'Fumbisi, Builsa South, Upper East, Ghana';
  const phone = s.contact_phone || '020 666 1039';
  const email = s.contact_email || 'info@birdsghana.org';

  return (
    <footer className="bg-birds-green-dark text-white">
      <div className="container-custom py-16 grid md:grid-cols-4 gap-8">
        <div>
          <div className="font-display font-bold text-2xl mb-4">BiRDS</div>
          <p className="text-sm text-gray-300 leading-relaxed">
            Basic Ideas for Rural Development and Sustainability. Building Lives for a Changed Living.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="text-gray-300 hover:text-white">About Us</Link></li>
            <li><Link href="/programs" className="text-gray-300 hover:text-white">Programs</Link></li>
            <li><Link href="/projects" className="text-gray-300 hover:text-white">Projects</Link></li>
            <li><Link href="/gallery" className="text-gray-300 hover:text-white">Gallery</Link></li>
            <li><Link href="/resources" className="text-gray-300 hover:text-white">Resources</Link></li>
            <li><Link href="/donate" className="text-gray-300 hover:text-white">Donate</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-gray-300">
            <li className="flex gap-2"><MapPin size={16} className="shrink-0 mt-0.5" /> {address}</li>
            <li className="flex gap-2"><Phone size={16} className="shrink-0 mt-0.5" /> {phone}</li>
            <li className="flex gap-2"><Mail size={16} className="shrink-0 mt-0.5" /> {email}</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Partner</h4>
          <p className="text-sm text-gray-300">
            In strategic synergy with <span className="text-birds-gold font-semibold">World Vision Ghana</span> — Builsa South Area Programme.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} BiRDS Ghana. All rights reserved.
      </div>
    </footer>
  );
}
