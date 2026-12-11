'use client';

export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#0b0805', color: '#f3e6cf', fontFamily: 'system-ui, sans-serif' }}>
        <title>Something went wrong · Dune Archive</title>
        <div style={{ textAlign: 'center', padding: 24 }}>
          <p style={{ letterSpacing: '.3em', fontSize: 12, color: '#e88a2c', textTransform: 'uppercase' }}>Sandstorm</p>
          <h1 style={{ fontSize: 32, margin: '8px 0 16px' }}>Something went wrong</h1>
          <button onClick={() => retry()} style={{ padding: '10px 18px', background: '#e88a2c', color: '#0b0805', border: 0, cursor: 'pointer', fontWeight: 700 }}>
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
