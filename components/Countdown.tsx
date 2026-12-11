'use client';

import { useEffect, useState } from 'react';
import { premiere } from '@/lib/dune';

const units = ['Days', 'Hours', 'Minutes', 'Seconds'];

function remaining(target: number) {
  const s = Math.max(0, Math.floor((target - Date.now()) / 1000));
  return { s, v: [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60] };
}

export function Countdown({ onLabel }: { onLabel?: (showing: boolean) => void }) {
  const target = new Date(premiere).getTime();
  const [v, setV] = useState<number[] | null>(null);

  useEffect(() => {
    const tick = () => {
      const r = remaining(target);
      setV(r.v);
      onLabel?.(r.s === 0);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target, onLabel]);

  return (
    <div className="dn-count" role="timer" aria-label={v ? `${v[0]} days, ${v[1]} hours, ${v[2]} minutes until the premiere` : 'Countdown'}>
      {units.map((u, i) => {
        const str = v ? String(Math.min(v[i], 99)).padStart(2, '0') : '--';
        return (
          <div key={u} style={{ display: 'contents' }}>
            {i > 0 && <span className="dn-count-sep" aria-hidden="true">:</span>}
            <div className="dn-count-cell" aria-hidden="true">
              <div className="dn-count-digits">
                {[0, 1].map((k) => (
                  <span key={`${k}-${str[k]}`} className={`dn-digit${v ? ' is-flip' : ''}`}>
                    {str[k]}
                  </span>
                ))}
              </div>
              <div className="dn-count-unit">{u.toUpperCase()}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
