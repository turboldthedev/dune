'use client';

import { useEffect } from 'react';

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="dn-page-pad dn-status">
      <p className="dn-eyebrow dn-eyebrow--spice">Sandstorm</p>
      <h1 className="dn-status-title">Something went wrong</h1>
      <p className="dn-body">A Coriolis storm took this page. Try again, or head back to the saga.</p>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <button className="dn-btn dn-btn--primary" onClick={() => retry()}>Try again →</button>
        <a href="/saga" className="dn-btn dn-btn--ghost">Back to the saga</a>
      </div>
    </main>
  );
}
