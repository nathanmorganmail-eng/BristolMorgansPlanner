import { useEffect, useRef, useState } from 'react';
import { SPORT_TEAMS, SPORT_LABELS, type SportTeam } from './sportsFixtures';

interface Props {
  selected: Set<SportTeam>;
  onToggle: (t: SportTeam) => void;
}

export function SportsMenu({ selected, onToggle }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="text-xs px-2 py-1 rounded"
        style={{
          background: selected.size > 0 ? 'var(--primary)' : 'var(--surface-2)',
          color: selected.size > 0 ? 'var(--primary-fg)' : 'var(--text)',
          fontWeight: selected.size > 0 ? 600 : 500,
        }}
        title="Toggle home-game fixtures on the planner"
      >
        Fixtures {selected.size > 0 && `(${selected.size})`} ▾
      </button>
      {open && (
        <div
          className="absolute z-40 mt-1 right-0 min-w-[180px] rounded shadow-lg py-1"
          style={{ background: 'var(--surface)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-lg, 0 10px 20px rgba(0,0,0,0.3))' }}
        >
          {SPORT_TEAMS.map((t) => {
            const on = selected.has(t);
            return (
              <label
                key={t}
                className="flex items-center gap-2 px-3 py-1.5 cursor-pointer text-sm"
                style={{ color: 'var(--text)' }}
              >
                <input
                  type="checkbox"
                  checked={on}
                  onChange={() => onToggle(t)}
                  style={{ accentColor: 'var(--primary)' }}
                />
                <span>{SPORT_LABELS[t]}</span>
              </label>
            );
          })}
          <div className="px-3 py-1 text-[10px]" style={{ color: 'var(--text-muted)' }}>
            Shows home games as Interest events
          </div>
        </div>
      )}
    </div>
  );
}
