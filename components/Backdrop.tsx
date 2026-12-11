'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useMedia } from './MediaContext';

/** A wide textless still behind a hero: slow zoom, scroll parallax, graded into the ground. */
export function Backdrop({ workId }: { workId: string }) {
  const { backdrop } = useMedia(workId);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 160]);
  if (!backdrop) return null;
  return (
    <div className="dn-backdrop" aria-hidden="true">
      <motion.div className="dn-backdrop-img" style={{ backgroundImage: `url(${backdrop})`, y }} initial={{ opacity: 0, scale: 1.15 }} animate={{ opacity: 1, scale: 1.04 }} transition={{ duration: 2.4, ease: 'easeOut' }} />
      <span className="dn-backdrop-grade" />
    </div>
  );
}
