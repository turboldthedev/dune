import type { Metadata } from 'next';
import { SagaHero } from '@/components/SagaHero';
import { SagaPath } from '@/components/SagaPath';

export const metadata: Metadata = { title: 'Saga' };

export default function SagaPage() {
  return (
    <>
      <SagaHero />
      <SagaPath />
    </>
  );
}
