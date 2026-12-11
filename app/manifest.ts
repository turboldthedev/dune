import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Dune Archive',
    short_name: 'Dune',
    description: 'A fan archive of the Dune universe.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0b0805',
    theme_color: '#0b0805',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
    ],
  };
}
