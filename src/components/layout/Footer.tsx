import Link from 'next/link';
import { Mail, Phone, MapPin, Facebook, Linkedin, Youtube } from 'lucide-react';
import { getSiteSettings } from '@/lib/settings';

function TikTokIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}

const socialLinks = [
  { label: 'YouTube', href: 'https://www.youtube.com/@BiRDSGhana', icon: <Youtube size={20} aria-hidden="true" /> },
  { label: 'TikTok', href: 'https://www.tiktok.com/@birdsghana', icon: <TikTokIcon /> },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61597842121281', icon: <Facebook size={20} aria-hidden="true" /> },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/birds-ghana/', icon: <Linkedin size={20} aria-hidden="true" /> },
];

export async function Footer() {
  const s = await getSiteSettings();
  const address = s.address || 'Fumbisi, Builsa South District, Upper East Region, Ghana';
  const phone = s.contact_phone || '0244 382 695';
  const email = s.contact_email || 'info@birdsghana.org';

  return (
    <footer className="bg-birds-green-dark text-white">
      <div className="container-custom py-16 grid gap-10 md:grid-cols-4">
        <div>
          <div className="font-display font-bold text-2xl mb-4">BiRDS Ghana</div>
          <p className="text-sm text-gray-300 leading-relaxed">
            Basic Ideas for Rural Development and Sustainability. Building lives for a changed living.
          </p>
          <div className="mt-5 flex items-center gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${link.label} (opens in a new tab)`}
                className="rounded-full bg-white/10 p-2 text-gray-200 transition hover:bg-birds-amber hover:text-birds-green-dark"
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="text-gray-300 hover:text-white">About us</Link></li>
            <li><Link href="/programs" className="text-gray-300 hover:text-white">Programmes</Link></li>
            <li><Link href="/projects" className="text-gray-300 hover:text-white">Projects</Link></li>
            <li><Link href="/gallery" className="text-gray-300 hover:text-white">Gallery</Link></li>
            <li><Link href="/resources" className="text-gray-300 hover:text-white">Resources</Link></li>
            <li><Link href="/get-involved" className="text-gray-300 hover:text-white">Get involved</Link></li>
            <li><Link href="/donate" className="text-gray-300 hover:text-white">Donate</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Partner</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>World Vision Ghana</li>
            <li>Builsa South Area Programme</li>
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
      </div>
      <div className="border-t border-white/10 py-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} BiRDS Ghana. All rights reserved.
      </div>
    </footer>
  );
}
