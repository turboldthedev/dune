import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, IBM_Plex_Mono, Manrope, Syncopate } from 'next/font/google';
import { Providers } from '@/components/Providers';
import { MediaProvider } from '@/components/MediaContext';
import { getMedia } from '@/lib/tmdb';
import { siteUrl } from '@/lib/site';
import './globals.css';

const display = Syncopate({ subsets: ['latin'], weight: ['400', '700'], variable: '--ff-display', display: 'swap' });
const serif = Cormorant_Garamond({ subsets: ['latin'], weight: ['500'], style: ['normal', 'italic'], variable: '--ff-serif', display: 'swap' });
const sans = Manrope({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--ff-sans', display: 'swap' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--ff-mono', display: 'swap' });

const description =
  'A fan archive of the Dune universe: every novel, film and series, the Great Houses, the known worlds, a premiere countdown and a trial of lore.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Dune Archive', template: '%s · Dune Archive' },
  description,
  alternates: { canonical: './' },
  openGraph: { type: 'website', siteName: 'Dune Archive', title: 'Dune Archive', description, url: './' },
  twitter: { card: 'summary_large_image', title: 'Dune Archive', description },
  applicationName: 'Dune Archive',
  appleWebApp: { capable: true, title: 'Dune', statusBarStyle: 'black-translucent' },
};

export const viewport: Viewport = {
  themeColor: '#0b0805',
  width: 'device-width',
  initialScale: 1,
};

// Applies the saved theme before paint so the page never flashes the wrong ground.
const themeScript = `try{var t=localStorage.getItem('dn-theme');if(t==='day'||t==='night')document.documentElement.dataset.theme=t}catch(e){}`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const media = await getMedia();
  return (
    <html lang="en" data-theme="night" className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <MediaProvider media={media}>
          <Providers>{children}</Providers>
        </MediaProvider>
      </body>
    </html>
  );
}
