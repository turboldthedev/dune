import type { Metadata } from 'next';
import { TrialQuiz } from '@/components/TrialQuiz';

export const metadata: Metadata = { title: 'The Trial' };

export default function TrialPage() {
  return <TrialQuiz />;
}
