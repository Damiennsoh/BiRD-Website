import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { getAdminUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const adminUser = await getAdminUser();

  return (
    <>
      <Header isAdmin={Boolean(adminUser)} />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  );
}
