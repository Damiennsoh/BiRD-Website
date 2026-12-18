#!/bin/bash
set -e
echo "🚀 Scaffolding BiRDS Next.js Project..."

# 1. Create Directory Structure
mkdir -p ".github/workflows"
mkdir -p "public/icons" "public/images"
mkdir -p "src/app/(public)/about"
mkdir -p "src/app/(public)/programs"
mkdir -p "src/app/(public)/projects"
mkdir -p "src/app/(public)/get-involved"
mkdir -p "src/app/(public)/contact"
mkdir -p "src/app/(public)/donate"
mkdir -p "src/app/admin/login"
mkdir -p "src/app/admin/dashboard"
mkdir -p "src/app/admin/messages"
mkdir -p "src/app/admin/settings"
mkdir -p "src/app/api/contact"
mkdir -p "src/app/api/heartbeat"
mkdir -p "src/app/api/donate/initialize"
mkdir -p "src/app/api/webhooks/paystack"
mkdir -p "src/app/api/admin/settings"
mkdir -p "src/app/api/admin/messages"
mkdir -p "src/components/layout"
mkdir -p "src/components/ui"
mkdir -p "src/components/home"
mkdir -p "src/components/donate"
mkdir -p "src/components/contact"
mkdir -p "src/components/admin"
mkdir -p "src/lib/supabase"

echo "📁 Directories created."

# 2. Write Configuration Files
cat << 'EOF_PKG' > package.json
{
  "name": "birds-website",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "@hookform/resolvers": "^3.9.0",
    "@supabase/ssr": "^0.5.1",
    "@supabase/supabase-js": "^2.45.4",
    "axios": "^1.7.7",
    "clsx": "^2.1.1",
    "lucide-react": "^0.453.0",
    "next": "14.2.15",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-hook-form": "^7.53.0",
    "zod": "^3.23.8"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^18",
    "@types/react-dom": "^18",
    "autoprefixer": "^10.4.20",
    "eslint": "^8",
    "eslint-config-next": "14.2.15",
    "postcss": "^8.4.47",
    "tailwindcss": "^3.4.13",
    "typescript": "^5"
  }
}
EOF_PKG

cat << 'EOF_NEXT' > next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**.paystack.com' },
      { protocol: 'https', hostname: '**.supabase.co' },
    ],
  },
  async headers() {
    return [
      {
        source: '/manifest.json',
        headers: [
          { key: 'Content-Type', value: 'application/manifest+json' },
        ],
      },
    ];
  },
};

export default nextConfig;
EOF_NEXT

cat << 'EOF_TW' > tailwind.config.ts
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        birds: {
          green: '#2D6A4F',
          'green-dark': '#1B4332',
          'green-light': '#52B788',
          gold: '#D4A017',
          cream: '#F8F5F0',
          dark: '#1A1A1A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
EOF_TW

cat << 'EOF_TS' > tsconfig.json
{
  "compilerOptions": {
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./src/*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
EOF_TS

cat << 'EOF_POST' > postcss.config.js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
EOF_POST

cat << 'EOF_ENV' > .env.local.example
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Paystack
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=pk_test_xxxxxxxxxxxxx
PAYSTACK_SECRET_KEY=sk_test_xxxxxxxxxxxxx

# App
NEXT_PUBLIC_SITE_URL=http://localhost:3000
EOF_ENV

cat << 'EOF_GIT' > .gitignore
node_modules/
.next/
out/
.env.local
.env*.local
.DS_Store
*.pem
.vscode/
EOF_GIT

cat << 'EOF_MANIFEST' > public/manifest.json
{
  "name": "BiRDS - Rural Development & Sustainability",
  "short_name": "BiRDS",
  "icons": [
    { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png" }
  ],
  "theme_color": "#2D6A4F",
  "background_color": "#ffffff",
  "display": "standalone",
  "start_url": "/"
}
EOF_MANIFEST

# 3. Global Styles & Root Layout
cat << 'EOF_CSS' > src/app/globals.css
@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700;800&display=swap');

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
  }
  html {
    scroll-behavior: smooth;
  }
  body {
    @apply bg-white text-birds-dark antialiased;
  }
}

@layer components {
  .container-custom {
    @apply max-w-7xl mx-auto px-4 sm:px-6 lg:px-8;
  }
  .section-padding {
    @apply py-16 md:py-24;
  }
  .btn-primary {
    @apply bg-birds-green hover:bg-birds-green-dark text-white font-semibold px-6 py-3 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg;
  }
  .btn-secondary {
    @apply bg-birds-gold hover:bg-yellow-600 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-200;
  }
  .btn-outline {
    @apply border-2 border-birds-green text-birds-green hover:bg-birds-green hover:text-white font-semibold px-6 py-3 rounded-lg transition-all duration-200;
  }
}
EOF_CSS

cat << 'EOF_ROOT_LAYOUT' > src/app/layout.tsx
import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'BiRDS - Basic Ideas for Rural Development and Sustainability',
  description: 'A grassroots CBO dedicated to structural transformation, socio-economic empowerment, and child flourishing in rural Ghana.',
  manifest: '/manifest.json',
  icons: {
    icon: '/icons/icon-192.png',
    apple: '/icons/icon-192.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#2D6A4F',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  );
}
EOF_ROOT_LAYOUT

cat << 'EOF_MANIFEST_TS' > src/app/manifest.ts
import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'BiRDS - Rural Development & Sustainability',
    short_name: 'BiRDS',
    description: 'Building Lives for a Changed Living',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#2D6A4F',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
EOF_MANIFEST_TS

# 4. UI Components
cat << 'EOF_UTILS' > src/lib/utils.ts
import { type ClassValue, clsx } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return inputs.filter(Boolean).join(' ');
}

export function formatCurrency(amount: number, currency = 'GHS') {
  return new Intl.NumberFormat('en-GH', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}
EOF_UTILS

cat << 'EOF_BTN' > src/components/ui/button.tsx
import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variants = {
      primary: 'btn-primary',
      secondary: 'btn-secondary',
      outline: 'btn-outline',
      ghost: 'text-birds-green hover:bg-birds-green/10 font-semibold px-4 py-2 rounded-lg',
    };
    const sizes = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg',
    };
    return (
      <button
        ref={ref}
        className={cn(variants[variant], sizes[size], className)}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
export { Button };
EOF_BTN

cat << 'EOF_INPUT' > src/components/ui/input.tsx
import { InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-birds-green focus:border-transparent outline-none transition',
        className
      )}
      {...props}
    />
  )
);
Input.displayName = 'Input';
export { Input };
EOF_INPUT

cat << 'EOF_TEXTAREA' > src/components/ui/textarea.tsx
import { TextareaHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-birds-green focus:border-transparent outline-none transition resize-none',
        className
      )}
      {...props}
    />
  )
);
Textarea.displayName = 'Textarea';
export { Textarea };
EOF_TEXTAREA

cat << 'EOF_CARD' > src/components/ui/card.tsx
import { cn } from '@/lib/utils';

export function Card({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden', className)} {...props}>
      {children}
    </div>
  );
}
export function CardHeader({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('p-6 border-b border-gray-100', className)}>{children}</div>;
}
export function CardContent({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('p-6', className)}>{children}</div>;
}
EOF_CARD

cat << 'EOF_BADGE' > src/components/ui/badge.tsx
import { cn } from '@/lib/utils';

export function Badge({ className, children, variant = 'default' }: { className?: string; children: React.ReactNode; variant?: 'default' | 'success' | 'warning' }) {
  const variants = {
    default: 'bg-birds-green/10 text-birds-green',
    success: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
  };
  return (
    <span className={cn('inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold', variants[variant], className)}>
      {children}
    </span>
  );
}
EOF_BADGE

# 5. Layout Components
cat << 'EOF_HEADER' > src/components/layout/Header.tsx
'use client';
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
          <div className="w-10 h-10 bg-birds-green rounded-lg flex items-center justify-center text-white font-bold font-display">
            B
          </div>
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
EOF_HEADER

cat << 'EOF_MOBILENAV' > src/components/layout/MobileNav.tsx
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  links: { href: string; label: string }[];
}

export function MobileNav({ open, onClose, links }: MobileNavProps) {
  return (
    <div className={cn('lg:hidden fixed inset-0 top-20 bg-white z-40 transition-transform', open ? 'translate-x-0' : 'translate-x-full')}>
      <nav className="flex flex-col p-6 gap-4">
        {links.map((link) => (
          <Link key={link.href} href={link.href} onClick={onClose} className="text-lg font-medium py-3 border-b border-gray-100">
            {link.label}
          </Link>
        ))}
        <Link href="/donate" onClick={onClose} className="btn-primary text-center mt-4">
          Donate Now
        </Link>
      </nav>
    </div>
  );
}
EOF_MOBILENAV

cat << 'EOF_FOOTER' > src/components/layout/Footer.tsx
import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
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
            <li><Link href="/donate" className="text-gray-300 hover:text-white">Donate</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-gray-300">
            <li className="flex gap-2"><MapPin size={16} className="shrink-0 mt-0.5" /> Fumbisi, Builsa South, Upper East, Ghana</li>
            <li className="flex gap-2"><Phone size={16} className="shrink-0 mt-0.5" /> 020 666 1039</li>
            <li className="flex gap-2"><Mail size={16} className="shrink-0 mt-0.5" /> info@birdsghana.org</li>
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
EOF_FOOTER

cat << 'EOF_PUB_LAYOUT' > "src/app/(public)/layout.tsx"
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  );
}
EOF_PUB_LAYOUT

# 6. Home Page & Components
cat << 'EOF_HOME' > "src/app/(public)/page.tsx"
import { Hero } from '@/components/home/Hero';
import { Stats } from '@/components/home/Stats';
import { Pillars } from '@/components/home/Pillars';
import { CTASection } from '@/components/home/CTASection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Pillars />
      <CTASection />
    </>
  );
}
EOF_HOME

cat << 'EOF_HERO' > src/components/home/Hero.tsx
import Link from 'next/link';

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-birds-green-dark via-birds-green to-birds-green-light text-white overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 25% 25%, white 2px, transparent 2px)', backgroundSize: '50px 50px' }} />
      <div className="container-custom relative py-24 md:py-32">
        <div className="max-w-3xl">
          <span className="inline-block bg-birds-gold/20 text-birds-gold px-4 py-1 rounded-full text-sm font-semibold mb-6">
            Grassroots CBO • Est. 2018
          </span>
          <h1 className="font-display text-4xl md:text-6xl font-bold leading-tight mb-6">
            Building Lives for a <span className="text-birds-gold">Changed Living</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-100 mb-8 leading-relaxed">
            A grassroots Community-Based Organization dedicated to structural transformation, socio-economic empowerment, and child flourishing in rural Ghana.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/donate" className="btn-secondary">Donate Now</Link>
            <Link href="/get-involved" className="bg-white/10 backdrop-blur border-2 border-white text-white hover:bg-white hover:text-birds-green-dark font-semibold px-6 py-3 rounded-lg transition">
              Partner With Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
EOF_HERO

cat << 'EOF_STATS' > src/components/home/Stats.tsx
const stats = [
  { value: '70+', label: 'Communities Reached' },
  { value: '1500+', label: 'Individuals Mobilized' },
  { value: '800+', label: 'S4T Groups Formed' },
  { value: '70%', label: 'Women Representation' },
];

export function Stats() {
  return (
    <section className="py-16 bg-birds-cream">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-4xl md:text-5xl font-bold text-birds-green mb-2">{stat.value}</div>
              <div className="text-gray-600 text-sm md:text-base">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
EOF_STATS

cat << 'EOF_PILLARS' > src/components/home/Pillars.tsx
import { TrendingUp, Heart, Leaf } from 'lucide-react';

const pillars = [
  {
    icon: TrendingUp,
    title: 'Economic Resilience',
    description: 'Empowering women and youth through Savings for Transformation (S4T), DreamSave digital ledgers, and micro-enterprises in shea, rice, and local raw materials.',
  },
  {
    icon: Heart,
    title: 'Child Well-Being',
    description: 'Mobilizing Community Child Protection Committees (CCPCs) to combat early marriage, school dropout, and child labor in rural areas.',
  },
  {
    icon: Leaf,
    title: 'Climate & WASH',
    description: 'Promoting conservation farming, landscape restoration, bushfire control, and safe drinking water access in Open Defecation Free environments.',
  },
];

export function Pillars() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-birds-green-dark mb-4">Our Strategic Pillars</h2>
          <p className="text-gray-600">Driving community-led development through sustainable programs and interventions.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="bg-white p-8 rounded-2xl border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-birds-green/10 rounded-xl flex items-center justify-center mb-6">
                <pillar.icon className="text-birds-green" size={28} />
              </div>
              <h3 className="font-display text-xl font-bold mb-3 text-birds-green-dark">{pillar.title}</h3>
              <p className="text-gray-600 leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
EOF_PILLARS

cat << 'EOF_CTA' > src/components/home/CTASection.tsx
import Link from 'next/link';

export function CTASection() {
  return (
    <section className="py-20 bg-birds-green-dark text-white">
      <div className="container-custom text-center max-w-3xl">
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">Together for a Resilient Builsa South</h2>
        <p className="text-lg text-gray-200 mb-8">
          When we empower a community to protect its children and care for its land, we secure sustainable development for generations.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/donate" className="btn-secondary">Support Our Work</Link>
          <Link href="/contact" className="bg-white/10 backdrop-blur border-2 border-white text-white hover:bg-white hover:text-birds-green-dark font-semibold px-6 py-3 rounded-lg transition">
            Get in Touch
          </Link>
        </div>
      </div>
    </section>
  );
}
EOF_CTA

# 7. Public Pages
cat << 'EOF_ABOUT' > "src/app/(public)/about/page.tsx"
export default function AboutPage() {
  return (
    <>
      <section className="bg-birds-cream py-16">
        <div className="container-custom max-w-3xl">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-birds-green-dark mb-4">About BiRDS</h1>
          <p className="text-lg text-gray-700">Building Lives for a Changed Living since 2018.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Rooted in Fumbisi and serving rural settlements across the Builsa South Traditional Area, BiRDS bridges community trust with structured technical partnership. We work directly with traditional leaders, women's groups, youth, smallholder farmers, and Persons with Disabilities (PWDs).
            </p>

            <div className="grid md:grid-cols-2 gap-8 my-12">
              <div className="bg-birds-green/5 p-8 rounded-2xl border-l-4 border-birds-green">
                <h3 className="font-display text-2xl font-bold text-birds-green-dark mb-3">Our Vision</h3>
                <p className="text-gray-700">To foster sustainable, resilient communities empowered by knowledge, social innovation, and active civic engagement—where every child thrives in a peaceful, safe, and economically empowered environment.</p>
              </div>
              <div className="bg-birds-gold/10 p-8 rounded-2xl border-l-4 border-birds-gold">
                <h3 className="font-display text-2xl font-bold text-birds-green-dark mb-3">Our Mission</h3>
                <p className="text-gray-700">To drive meaningful social change through grassroots outreach, evidence-based programs, and community-centered social work—empowering communities today while expanding our impact nationwide.</p>
              </div>
            </div>

            <h2 className="font-display text-3xl font-bold text-birds-green-dark mt-12 mb-6">Core Values</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { title: 'Honesty & Respect', desc: 'Dealing openly and truthfully, treating every person with dignity and fairness.' },
                { title: 'Transparency & Accountability', desc: 'Managing resources prudently and reporting openly on how funds are used.' },
                { title: 'Creativity', desc: 'Seeking innovative, practical, and context-appropriate solutions to rural challenges.' },
                { title: 'Gender Sensitiveness', desc: 'Ensuring equitable access for women, men, and persons with disabilities.' },
                { title: 'Participation & Sustainability', desc: 'Involving communities as active partners to build local ownership.' },
                { title: 'Child Rights', desc: 'Protecting and promoting the safety and wellbeing of children in all programs.' },
              ].map((v) => (
                <div key={v.title} className="flex gap-4">
                  <div className="w-2 bg-birds-green rounded-full shrink-0" />
                  <div>
                    <h4 className="font-semibold text-birds-green-dark mb-1">{v.title}</h4>
                    <p className="text-gray-600 text-sm">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
EOF_ABOUT

cat << 'EOF_PROGRAMS' > "src/app/(public)/programs/page.tsx"
import { TrendingUp, Heart, Leaf, Users } from 'lucide-react';

const programs = [
  {
    icon: TrendingUp,
    title: 'Savings for Transformation (S4T)',
    desc: 'Empowering rural women to pool modest savings, access capital, and build sustainable micro-enterprises. Digital tools like DreamSave bring financial literacy and transparency to village savings groups.',
    outcomes: ['500+ individuals mobilized', '70% women representation', '800+ groups formed'],
  },
  {
    icon: Heart,
    title: 'Child Protection & Education',
    desc: 'Mobilizing Community Child Protection Committees (CCPCs) and running Child/School Clubs focused on reading and extra-curricular activities to combat school dropouts and child labor.',
    outcomes: ['CCPC training', 'School retention advocacy', 'Child rights protection'],
  },
  {
    icon: Leaf,
    title: 'Eco-Agriculture & WASH',
    desc: 'Training smallholder farmers in conservation farming and organic compost. Mobilizing communities for CLTS to achieve Open Defecation Free (ODF) status and protect safe water points.',
    outcomes: ['Soil restoration', 'Climate resilience', 'ODF communities'],
  },
  {
    icon: Users,
    title: 'Inclusive Livelihoods (PWD Support)',
    desc: 'Advocating for channeling the 3% DACF and donor resources into structured business support, skills training, and seed capital for Persons with Disabilities.',
    outcomes: ['Skills training', 'Seed capital', 'Market linkage'],
  },
];

export default function ProgramsPage() {
  return (
    <>
      <section className="bg-birds-cream py-16">
        <div className="container-custom">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-birds-green-dark mb-4">Our Programs</h1>
          <p className="text-lg text-gray-700 max-w-2xl">Four strategic pillars driving community-led development across Builsa South.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom grid md:grid-cols-2 gap-8">
          {programs.map((p) => (
            <div key={p.title} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
              <div className="w-14 h-14 bg-birds-green/10 rounded-xl flex items-center justify-center mb-6">
                <p.icon className="text-birds-green" size={28} />
              </div>
              <h3 className="font-display text-2xl font-bold text-birds-green-dark mb-3">{p.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{p.desc}</p>
              <ul className="space-y-2">
                {p.outcomes.map((o) => (
                  <li key={o} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="w-1.5 h-1.5 bg-birds-gold rounded-full" /> {o}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
EOF_PROGRAMS

cat << 'EOF_PROJECTS' > "src/app/(public)/projects/page.tsx"
import { Badge } from '@/components/ui/badge';

const projects = [
  { title: 'S4T Group Training', focus: 'Community Banking & Savings', status: 'Executed' },
  { title: 'Youth Impact (YEIC)', focus: 'Entrepreneurship & Fintech', status: 'Executed' },
  { title: 'Child/School Clubs', focus: 'Reading & Extra-Curricular', status: 'Executed' },
  { title: 'Community Dialogue', focus: 'Environment & Land Equity', status: 'Planned' },
  { title: 'Green Flame Builsa', focus: 'Energy Efficient Stoves', status: 'Planned' },
  { title: 'Vocational Excellence', focus: 'Certified TVET Skills', status: 'Planned' },
];

export default function ProjectsPage() {
  return (
    <>
      <section className="bg-birds-cream py-16">
        <div className="container-custom">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-birds-green-dark mb-4">Projects & Impact</h1>
          <p className="text-lg text-gray-700 max-w-2xl">Our portfolio of executed and planned interventions.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom">
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-birds-green-dark text-white">
                  <tr>
                    <th className="text-left p-4 font-semibold">Project</th>
                    <th className="text-left p-4 font-semibold">Focus Area</th>
                    <th className="text-left p-4 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((p, i) => (
                    <tr key={p.title} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="p-4 font-medium text-birds-green-dark">{p.title}</td>
                      <td className="p-4 text-gray-600">{p.focus}</td>
                      <td className="p-4">
                        <Badge variant={p.status === 'Executed' ? 'success' : 'warning'}>{p.status}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
EOF_PROJECTS

cat << 'EOF_INVOLVED' > "src/app/(public)/get-involved/page.tsx"
import Link from 'next/link';
import { HandHeart, Users, Building2 } from 'lucide-react';

const ways = [
  { icon: HandHeart, title: 'Donate', desc: 'Support our programs with a one-time or recurring gift.', link: '/donate', cta: 'Donate Now' },
  { icon: Users, title: 'Volunteer', desc: 'Share your skills in agriculture, health, education, or tech.', link: '/contact', cta: 'Join Us' },
  { icon: Building2, title: 'Partner', desc: 'Institutional partnership for donors, NGOs, and government.', link: '/contact', cta: 'Partner With Us' },
];

export default function GetInvolvedPage() {
  return (
    <>
      <section className="bg-birds-cream py-16">
        <div className="container-custom">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-birds-green-dark mb-4">Get Involved</h1>
          <p className="text-lg text-gray-700 max-w-2xl">Many ways to support our mission in Builsa South.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom grid md:grid-cols-3 gap-8">
          {ways.map((w) => (
            <div key={w.title} className="bg-white p-8 rounded-2xl border border-gray-100 text-center">
              <div className="w-16 h-16 bg-birds-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <w.icon className="text-birds-green" size={32} />
              </div>
              <h3 className="font-display text-2xl font-bold text-birds-green-dark mb-3">{w.title}</h3>
              <p className="text-gray-600 mb-6">{w.desc}</p>
              <Link href={w.link} className="btn-primary inline-block">{w.cta}</Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
EOF_INVOLVED

cat << 'EOF_CONTACT' > "src/app/(public)/contact/page.tsx"
import { ContactForm } from '@/components/contact/ContactForm';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function ContactPage() {
  return (
    <>
      <section className="bg-birds-cream py-16">
        <div className="container-custom">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-birds-green-dark mb-4">Contact Us</h1>
          <p className="text-lg text-gray-700">We'd love to hear from you.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="font-display text-2xl font-bold text-birds-green-dark mb-6">Get in Touch</h2>
            <div className="space-y-4 mb-8">
              <div className="flex gap-4">
                <MapPin className="text-birds-green shrink-0" size={24} />
                <div>
                  <div className="font-semibold">Address</div>
                  <div className="text-gray-600">Naa Gamni Fuel Station, Same Within Radio Fumbisi, P.O. Box 3, Builsa South, Upper East, Ghana</div>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="text-birds-green shrink-0" size={24} />
                <div>
                  <div className="font-semibold">Phone</div>
                  <div className="text-gray-600">020 666 1039 | 0244 382 695</div>
                </div>
              </div>
              <div className="flex gap-4">
                <Mail className="text-birds-green shrink-0" size={24} />
                <div>
                  <div className="font-semibold">Email</div>
                  <div className="text-gray-600">info@birdsghana.org</div>
                </div>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
EOF_CONTACT

cat << 'EOF_CONTACT_FORM' > src/components/contact/ContactForm.tsx
'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email'),
  subject: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type FormData = z.infer<typeof schema>;

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus('success');
      reset();
    } catch {
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-4">
      <div>
        <Input placeholder="Your Name" {...register('name')} />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
      </div>
      <div>
        <Input type="email" placeholder="Email Address" {...register('email')} />
        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
      </div>
      <div>
        <Input placeholder="Subject (optional)" {...register('subject')} />
      </div>
      <div>
        <Textarea placeholder="Your message..." rows={5} {...register('message')} />
        {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
      </div>
      <Button type="submit" disabled={status === 'loading'} className="w-full">
        {status === 'loading' ? 'Sending...' : 'Send Message'}
      </Button>
      {status === 'success' && <p className="text-green-600 text-sm">Message sent! We'll get back to you soon.</p>}
      {status === 'error' && <p className="text-red-500 text-sm">Failed to send. Please try again.</p>}
    </form>
  );
}
EOF_CONTACT_FORM

cat << 'EOF_DONATE' > "src/app/(public)/donate/page.tsx"
import { DonationForm } from '@/components/donate/DonationForm';

export default function DonatePage() {
  return (
    <>
      <section className="bg-birds-cream py-16">
        <div className="container-custom max-w-3xl">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-birds-green-dark mb-4">Support Our Work</h1>
          <p className="text-lg text-gray-700">Your donation directly empowers rural communities in Builsa South.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom max-w-xl">
          <DonationForm />
        </div>
      </section>
    </>
  );
}
EOF_DONATE

cat << 'EOF_DONATE_FORM' > src/components/donate/DonationForm.tsx
'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  amount: z.coerce.number().min(1, 'Enter a valid amount'),
});

type FormData = z.infer<typeof schema>;

const presets = [50, 100, 250, 500];

export function DonationForm() {
  const [status, setStatus] = useState<'idle' | 'loading'>('idle');
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { amount: 100 },
  });

  const onSubmit = async (data: FormData) => {
    setStatus('loading');
    try {
      const res = await fetch('/api/donate/initialize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, currency: 'GHS' }),
      });
      const { authorization_url } = await res.json();
      if (authorization_url) window.location.href = authorization_url;
    } catch {
      setStatus('idle');
      alert('Failed to initialize payment. Please try again.');
    }
  };

  return (
    <Card>
      <CardContent className="p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Your Name</label>
            <Input {...register('name')} placeholder="John Doe" />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <Input type="email" {...register('email')} placeholder="you@example.com" />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Amount (GHS)</label>
            <div className="flex gap-2 mb-2">
              {presets.map((p) => (
                <button key={p} type="button" onClick={() => setValue('amount', p)} className="flex-1 py-2 border border-birds-green text-birds-green rounded-lg hover:bg-birds-green hover:text-white transition text-sm font-semibold">
                  ₵{p}
                </button>
              ))}
            </div>
            <Input type="number" {...register('amount')} />
            {errors.amount && <p className="text-red-500 text-sm mt-1">{errors.amount.message}</p>}
          </div>
          <Button type="submit" disabled={status === 'loading'} className="w-full">
            {status === 'loading' ? 'Redirecting to Paystack...' : 'Donate Securely via Paystack'}
          </Button>
          <p className="text-xs text-gray-500 text-center">Payments are securely processed by Paystack.</p>
        </form>
      </CardContent>
    </Card>
  );
}
EOF_DONATE_FORM

# 8. Admin Panel & Supabase Libs
cat << 'EOF_MID' > src/middleware.ts
import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { cookies } from 'next/headers';

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return cookies().getAll(); },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) => supabaseResponse.cookies.set(name, value, options));
        },
      },
    }
  );

  if (request.nextUrl.pathname.startsWith('/admin') && !request.nextUrl.pathname.includes('/admin/login')) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      const url = request.nextUrl.clone();
      url.pathname = '/admin/login';
      return NextResponse.redirect(url);
    }
  }

  return supabaseResponse;
}

export const config = { matcher: ['/admin/:path*'] };
EOF_MID

cat << 'EOF_SUPA_CLIENT' > src/lib/supabase/client.ts
import { createBrowserClient } from '@supabase/ssr';

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
EOF_SUPA_CLIENT

cat << 'EOF_SUPA_SERVER' > src/lib/supabase/server.ts
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export function createClient() {
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return cookies().getAll(); },
        setAll(cookiesToSet) {
          try { cookiesToSet.forEach(({ name, value, options }) => cookies().set(name, value, options)); } catch {}
        },
      },
    }
  );
}
EOF_SUPA_SERVER

cat << 'EOF_SUPA_ADMIN' > src/lib/supabase/admin.ts
import { createClient } from '@supabase/supabase-js';

export function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );
}
EOF_SUPA_ADMIN

cat << 'EOF_ADMIN_LOGIN' > src/app/admin/login/page.tsx
'use client';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const supabase = createClient();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError(error.message);
    else router.push('/admin/dashboard');
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-birds-cream p-4">
      <form onSubmit={handleLogin} className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md space-y-4">
        <h1 className="font-display text-2xl font-bold text-birds-green-dark text-center">BiRDS Admin</h1>
        <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <Input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <Button type="submit" disabled={loading} className="w-full">{loading ? 'Signing in...' : 'Sign In'}</Button>
      </form>
    </div>
  );
}
EOF_ADMIN_LOGIN

cat << 'EOF_ADMIN_LAYOUT' > src/app/admin/layout.tsx
import { AdminSidebar } from '@/components/admin/AdminSidebar';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      <AdminSidebar />
      <main className="flex-1 p-6 md:p-10 md:ml-64">{children}</main>
    </div>
  );
}
EOF_ADMIN_LAYOUT

cat << 'EOF_ADMIN_SIDEBAR' > src/components/admin/AdminSidebar.tsx
'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, Mail, Settings, LogOut } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

const links = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/messages', label: 'Messages', icon: Mail },
  { href: '/admin/settings', label: 'Site Settings', icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/admin/login');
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
        <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 w-full text-left mt-8">
          <LogOut size={20} /> Sign Out
        </button>
      </nav>
    </aside>
  );
}
EOF_ADMIN_SIDEBAR

cat << 'EOF_ADMIN_DASH' > src/app/admin/dashboard/page.tsx
import { createAdminClient } from '@/lib/supabase/admin';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, DollarSign, Eye } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const supabase = createAdminClient();
  const [{ count: msgCount }, { count: unreadCount }, { count: donationCount }] = await Promise.all([
    supabase.from('messages').select('*', { count: 'exact', head: true }),
    supabase.from('messages').select('*', { count: 'exact', head: true }).eq('is_read', false),
    supabase.from('donations').select('*', { count: 'exact', head: true }).eq('status', 'success'),
  ]);

  const stats = [
    { label: 'Total Messages', value: msgCount ?? 0, icon: Mail, color: 'bg-blue-100 text-blue-600' },
    { label: 'Unread', value: unreadCount ?? 0, icon: Eye, color: 'bg-yellow-100 text-yellow-600' },
    { label: 'Successful Donations', value: donationCount ?? 0, icon: DollarSign, color: 'bg-green-100 text-green-600' },
  ];

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-birds-green-dark mb-8">Dashboard</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="p-6 flex items-center gap-4">
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${s.color}`}>
                <s.icon size={28} />
              </div>
              <div>
                <div className="text-3xl font-bold">{s.value}</div>
                <div className="text-sm text-gray-600">{s.label}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
EOF_ADMIN_DASH

cat << 'EOF_ADMIN_MSG' > src/app/admin/messages/page.tsx
import { createAdminClient } from '@/lib/supabase/admin';
import { MessagesTable } from '@/components/admin/MessagesTable';

export const dynamic = 'force-dynamic';

export default async function MessagesPage() {
  const supabase = createAdminClient();
  const { data } = await supabase.from('messages').select('*').order('created_at', { ascending: false });
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-birds-green-dark mb-8">Messages</h1>
      <MessagesTable messages={data ?? []} />
    </div>
  );
}
EOF_ADMIN_MSG

cat << 'EOF_ADMIN_MSG_TABLE' > src/components/admin/MessagesTable.tsx
'use client';
import { Badge } from '@/components/ui/badge';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

interface Message {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  message_body: string;
  is_read: boolean;
  created_at: string;
}

export function MessagesTable({ messages }: { messages: Message[] }) {
  const router = useRouter();
  const supabase = createClient();

  const markAsRead = async (id: string) => {
    await supabase.from('messages').update({ is_read: true }).eq('id', id);
    router.refresh();
  };

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left p-4 text-sm font-semibold">From</th>
              <th className="text-left p-4 text-sm font-semibold">Subject</th>
              <th className="text-left p-4 text-sm font-semibold">Date</th>
              <th className="text-left p-4 text-sm font-semibold">Status</th>
              <th className="text-left p-4 text-sm font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {messages.map((m) => (
              <tr key={m.id} className="border-t hover:bg-gray-50">
                <td className="p-4">
                  <div className="font-medium">{m.name}</div>
                  <div className="text-sm text-gray-500">{m.email}</div>
                </td>
                <td className="p-4 text-sm">{m.subject || '(No subject)'}</td>
                <td className="p-4 text-sm text-gray-600">{new Date(m.created_at).toLocaleDateString()}</td>
                <td className="p-4"><Badge variant={m.is_read ? 'default' : 'warning'}>{m.is_read ? 'Read' : 'Unread'}</Badge></td>
                <td className="p-4">
                  {!m.is_read && (
                    <button onClick={() => markAsRead(m.id)} className="text-birds-green hover:underline text-sm">Mark read</button>
                  )}
                </td>
              </tr>
            ))}
            {messages.length === 0 && (
              <tr><td colSpan={5} className="p-8 text-center text-gray-500">No messages yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
EOF_ADMIN_MSG_TABLE

cat << 'EOF_ADMIN_SETTINGS' > src/app/admin/settings/page.tsx
import { createAdminClient } from '@/lib/supabase/admin';
import { SettingsForm } from '@/components/admin/SettingsForm';

export const dynamic = 'force-dynamic';

export default async function SettingsPage() {
  const supabase = createAdminClient();
  const { data } = await supabase.from('site_settings').select('*');
  const settingsMap = Object.fromEntries((data ?? []).map((s: any) => [s.key, s.value]));
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-birds-green-dark mb-8">Site Settings</h1>
      <SettingsForm initialSettings={settingsMap} />
    </div>
  );
}
EOF_ADMIN_SETTINGS

cat << 'EOF_ADMIN_SETTINGS_FORM' > src/components/admin/SettingsForm.tsx
'use client';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { createClient } from '@/lib/supabase/client';

const fields = [
  { key: 'hero_title', label: 'Hero Title', type: 'text' },
  { key: 'hero_subtitle', label: 'Hero Subtitle', type: 'text' },
  { key: 'mission_statement', label: 'Mission Statement', type: 'textarea' },
  { key: 'vision_statement', label: 'Vision Statement', type: 'textarea' },
  { key: 'contact_email', label: 'Contact Email', type: 'email' },
  { key: 'contact_phone', label: 'Contact Phone', type: 'text' },
  { key: 'address', label: 'Address', type: 'textarea' },
];

export function SettingsForm({ initialSettings }: { initialSettings: Record<string, string> }) {
  const [values, setValues] = useState(initialSettings);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const supabase = createClient();

  const handleSave = async () => {
    setSaving(true);
    for (const [key, value] of Object.entries(values)) {
      await supabase.from('site_settings').upsert({ key, value, updated_at: new Date().toISOString() }, { onConflict: 'key' });
    }
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 space-y-6 max-w-2xl">
      {fields.map((f) => (
        <div key={f.key}>
          <label className="block text-sm font-medium mb-2">{f.label}</label>
          {f.type === 'textarea' ? (
            <Textarea rows={3} value={values[f.key] || ''} onChange={(e) => setValues({ ...values, [f.key]: e.target.value })} />
          ) : (
            <Input type={f.type} value={values[f.key] || ''} onChange={(e) => setValues({ ...values, [f.key]: e.target.value })} />
          )}
        </div>
      ))}
      <div className="flex items-center gap-4">
        <Button onClick={handleSave} disabled={saving}>{saving ? 'Saving...' : 'Save Changes'}</Button>
        {saved && <span className="text-green-600 text-sm">✓ Saved successfully</span>}
      </div>
    </div>
  );
}
EOF_ADMIN_SETTINGS_FORM

# 9. API Routes
cat << 'EOF_API_CONTACT' > src/app/api/contact/route.ts
import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, subject, message } = body;
    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }
    const supabase = createAdminClient();
    const { error } = await supabase.from('messages').insert({
      name, email, subject: subject || null, message_body: message,
    });
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
EOF_API_CONTACT

cat << 'EOF_API_DONATE_INIT' > src/app/api/donate/initialize/route.ts
import { NextResponse } from 'next/server';
import axios from 'axios';

export async function POST(req: Request) {
  try {
    const { name, email, amount, currency = 'GHS' } = await req.json();
    const reference = `BIRDS_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

    const response = await axios.post(
      'https://api.paystack.co/transaction/initialize',
      {
        email,
        amount: Math.round(amount * 100),
        currency,
        reference,
        metadata: { donor_name: name, cancel_action: `${process.env.NEXT_PUBLIC_SITE_URL}/donate` },
      },
      { headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`, 'Content-Type': 'application/json' } }
    );

    return NextResponse.json({
      authorization_url: response.data.data.authorization_url,
      reference,
    });
  } catch (e: any) {
    return NextResponse.json({ error: e.response?.data?.message || e.message }, { status: 500 });
  }
}
EOF_API_DONATE_INIT

cat << 'EOF_API_WEBHOOK' > src/app/api/webhooks/paystack/route.ts
import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { createAdminClient } from '@/lib/supabase/admin';

export async function POST(req: Request) {
  try {
    const body = await req.text();
    const signature = req.headers.get('x-paystack-signature') || '';
    const hash = crypto.createHash('sha512').update(process.env.PAYSTACK_SECRET_KEY! + body).digest('hex');

    if (hash !== signature) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
    }

    const event = JSON.parse(body);
    if (event.event === 'charge.success') {
      const data = event.data;
      const supabase = createAdminClient();
      await supabase.from('donations').insert({
        paystack_reference: data.reference,
        amount: data.amount / 100,
        currency: data.currency,
        donor_name: data.metadata?.donor_name || data.customer?.email,
        donor_email: data.customer?.email,
        status: 'success',
      });
    }
    return NextResponse.json({ received: true });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
EOF_API_WEBHOOK

cat << 'EOF_API_HEARTBEAT' > src/app/api/heartbeat/route.ts
import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';

export async function GET() {
  try {
    const supabase = createAdminClient();
    await supabase.from('site_settings').select('id').limit(1).single();
    return NextResponse.json({ status: 'alive', timestamp: new Date().toISOString() });
  } catch {
    return NextResponse.json({ status: 'error' }, { status: 500 });
  }
}
EOF_API_HEARTBEAT

cat << 'EOF_API_ADMIN_SETTINGS' > src/app/api/admin/settings/route.ts
import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { data } = await supabase.from('site_settings').select('*');
  return NextResponse.json(data);
}
EOF_API_ADMIN_SETTINGS

cat << 'EOF_API_ADMIN_MSG' > src/app/api/admin/messages/route.ts
import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { data } = await supabase.from('messages').select('*').order('created_at', { ascending: false });
  return NextResponse.json(data);
}
EOF_API_ADMIN_MSG

# 10. GitHub Actions
cat << 'EOF_GHA' > .github/workflows/keep-supabase-alive.yml
name: Keep Supabase Awake

on:
  schedule:
    - cron: '0 */12 * * *'
  workflow_dispatch:

jobs:
  ping:
    runs-on: ubuntu-latest
    steps:
      - name: Ping Heartbeat
        run: |
          curl -s -o /dev/null -w "HTTP %{http_code}\n" ${{ secrets.SITE_URL }}/api/heartbeat
EOF_GHA

# 11. Create Placeholder Icons
echo "Creating placeholder icons..."
echo '<svg xmlns="http://www.w3.org/2000/svg" width="192" height="192" viewBox="0 0 192 192"><rect width="192" height="192" fill="#2D6A4F"/><text x="96" y="110" font-family="Arial" font-size="80" font-weight="bold" fill="white" text-anchor="middle">B</text></svg>' > public/icons/icon-192.svg
echo '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><rect width="512" height="512" fill="#2D6A4F"/><text x="256" y="290" font-family="Arial" font-size="200" font-weight="bold" fill="white" text-anchor="middle">B</text></svg>' > public/icons/icon-512.svg

# Note: Next.js manifest expects PNGs, so we'll create empty PNG placeholders for now
touch public/icons/icon-192.png
touch public/icons/icon-512.png

echo "✅ Scaffolding complete! Run 'npm install' and then 'npm run dev' to start."