'use client';

import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { SheetProvider } from './DetailSheet';
import { Cursor } from './fx';

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <SheetProvider>{children}</SheetProvider>
      <Cursor />
    </MotionConfig>
  );
}
