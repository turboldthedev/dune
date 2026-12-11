'use client';

import { motion } from 'framer-motion';

/** Every section enters with a short rise and a sweep of spice across the top. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <motion.div
        className="dn-route-sweep"
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: 1, opacity: 0 }}
        transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
        aria-hidden="true"
      />
      <motion.div
        initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transitionEnd: { filter: 'none' } }}
        transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
