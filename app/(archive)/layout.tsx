import { AppHeader, Footer } from '@/components/AppHeader';
import { SandField, ScrollProgress } from '@/components/fx';
import { hasTmdb } from '@/lib/tmdb';

export default function ArchiveLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SandField className="dn-ambient-sand" count={70} />
      <AppHeader />
      <ScrollProgress />
      <main className="dn-main">{children}</main>
      <Footer tmdb={hasTmdb()} />
    </>
  );
}
