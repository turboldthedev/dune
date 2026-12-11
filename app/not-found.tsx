import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="dn-page-pad dn-status">
      <p className="dn-eyebrow dn-eyebrow--spice">404 · Lost in the deep desert</p>
      <h1 className="dn-status-title">No sietch here</h1>
      <p className="dn-body">The page you followed has been swallowed by the sand. Walk without rhythm and head back to the archive.</p>
      <Link href="/saga" className="dn-btn dn-btn--primary">Back to the saga →</Link>
    </main>
  );
}
