import type { Metadata } from 'next';
import { Glossary } from '@/components/Glossary';
import { WorldMap } from '@/components/WorldMap';

export const metadata: Metadata = { title: 'Known Worlds' };

export default function WorldsPage() {
  return (
    <>
      <WorldMap />
      <Glossary />
    </>
  );
}
