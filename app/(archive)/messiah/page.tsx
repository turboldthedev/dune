import type { Metadata } from 'next';
import { Messiah } from '@/components/Messiah';

export const metadata: Metadata = { title: 'Part Three' };

export default function MessiahPage() {
  return <Messiah />;
}
