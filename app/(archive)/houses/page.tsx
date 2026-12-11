import type { Metadata } from 'next';
import { HouseCrests } from '@/components/HouseCrests';
import { LoreChronicle } from '@/components/LoreChronicle';

export const metadata: Metadata = { title: 'Great Houses' };

export default function HousesPage() {
  return (
    <>
      <HouseCrests />
      <LoreChronicle />
    </>
  );
}
