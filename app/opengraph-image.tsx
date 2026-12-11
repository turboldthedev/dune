import { ImageResponse } from 'next/og';

export const alt = 'Dune Archive: a fan archive of the Dune universe';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          color: '#f3e6cf',
          background: 'radial-gradient(circle at 78% 30%, #e88a2c 0%, #8a3d12 18%, #2a1206 42%, #0b0805 70%)',
        }}
      >
        <div style={{ display: 'flex', fontSize: 22, letterSpacing: 10, color: '#e88a2c' }}>FAN ARCHIVE</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 150, fontWeight: 700, letterSpacing: 40, lineHeight: 1 }}>DUNE</div>
          <div style={{ display: 'flex', marginTop: 24, fontSize: 34, color: '#cbb89a' }}>
            Every novel, film and series. The Great Houses, the known worlds and a trial of lore.
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 18, color: '#8c7b63' }}>
          Dune and related names belong to their rights holders.
        </div>
      </div>
    ),
    size,
  );
}
