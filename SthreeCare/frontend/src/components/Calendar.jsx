import { useMemo, useState } from 'react';
import { useApp } from '../hooks/AppContext';

const pad = (n) => String(n).padStart(2, '0');
const key = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;
const DAY = 86400000;

// All date maths in UTC so server dates (UTC midnight) never shift a day.
export function periodDayKeys(records, avgPeriod = 5) {
  const set = new Set();
  records.forEach((r) => {
    const s = new Date(r.startDate).getTime();
    const e = r.endDate ? new Date(r.endDate).getTime() : s + (avgPeriod - 1) * DAY;
    for (let t = s; t <= e && t - s < 15 * DAY; t += DAY) set.add(new Date(t).toISOString().slice(0, 10));
  });
  return set;
}
export function estimateKeys(nextISO, avgPeriod = 5) {
  const set = new Set();
  if (!nextISO) return set;
  const s = new Date(nextISO).getTime();
  for (let i = 0; i < avgPeriod; i++) set.add(new Date(s + i * DAY).toISOString().slice(0, 10));
  return set;
}

export default function Calendar({ records, stats }) {
  const { lang, t } = useApp();
  const now = new Date();
  const [cursor, setCursor] = useState({ y: now.getFullYear(), m: now.getMonth() });
  const avg = stats?.averagePeriodLength || 5;
  const periodKeys = useMemo(() => periodDayKeys(records, avg), [records, avg]);
  const estKeys = useMemo(() => estimateKeys(stats?.nextPeriodEstimate, avg), [stats, avg]);

  const first = new Date(cursor.y, cursor.m, 1);
  const daysInMonth = new Date(cursor.y, cursor.m + 1, 0).getDate();
  const cells = [...Array(first.getDay()).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  const locale = lang === 'te' ? 'te-IN' : 'en-IN';
  const monthLabel = first.toLocaleDateString(locale, { month: 'long', year: 'numeric' });
  const weekdays = Array.from({ length: 7 }, (_, i) => new Date(2023, 0, 1 + i).toLocaleDateString(locale, { weekday: 'narrow' }));
  const todayKey = key(now.getFullYear(), now.getMonth(), now.getDate());
  const move = (d) => setCursor(({ y, m }) => { const x = new Date(y, m + d, 1); return { y: x.getFullYear(), m: x.getMonth() }; });

  return (
    <div className="card calendar">
      <div className="cal-head">
        <button className="icon-btn" onClick={() => move(-1)} aria-label="Previous month">‹</button>
        <strong>{monthLabel}</strong>
        <button className="icon-btn" onClick={() => move(1)} aria-label="Next month">›</button>
      </div>
      <div className="cal-grid" role="grid">
        {weekdays.map((w, i) => <div key={i} className="cal-wd">{w}</div>)}
        {cells.map((d, i) => {
          if (!d) return <div key={`e${i}`} />;
          const k = key(cursor.y, cursor.m, d);
          const cls = ['cal-day', periodKeys.has(k) && 'period', !periodKeys.has(k) && estKeys.has(k) && 'est', k === todayKey && 'today'].filter(Boolean).join(' ');
          return <div key={k} className={cls} role="gridcell" data-date={k}>{d}</div>;
        })}
      </div>
      <div className="legend">
        <span><i className="dot period" />{t('tracker.legendPeriod')}</span>
        <span><i className="dot est" />{t('tracker.legendNext')}</span>
      </div>
    </div>
  );
}
