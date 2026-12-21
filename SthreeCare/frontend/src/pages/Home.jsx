import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../hooks/AppContext';
import { api } from '../services/api';
import { CalendarIcon, ChatIcon, MicIcon, DropIcon } from '../components/Icons';
import Disclaimer from '../components/Disclaimer';

const DAY = 86400000;
export function daysUntil(iso) {
  const target = Date.UTC(...new Date(iso).toISOString().slice(0, 10).split('-').map((v, i) => (i === 1 ? v - 1 : +v)));
  const n = new Date();
  const today = Date.UTC(n.getFullYear(), n.getMonth(), n.getDate());
  return Math.round((target - today) / DAY);
}

export default function Home() {
  const { t, user } = useApp();
  const [stats, setStats] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => { api.periods().then((d) => setStats(d.stats)).catch(() => setFailed(true)); }, []);

  let main = t('home.noData');
  if (stats?.nextPeriodEstimate) {
    const d = daysUntil(stats.nextPeriodEstimate);
    main = d > 0 ? t('home.inDays', { n: d }) : d === 0 ? t('home.today') : t('home.overdue', { n: -d });
  }
  return (
    <div className="stack">
      <h1 className="hello">{t('home.hello')}, {user?.name?.split(' ')[0]} 🌸</h1>
      <section className="card hero-card">
        <div className="hero-ic"><DropIcon size={30} /></div>
        <div>
          <p className="label">{t('home.nextPeriod')}</p>
          <p className="big-text">{failed ? t('common.offlineNote') : main}</p>
          {stats?.averageCycleLength && <p className="label">{t('home.avgCycle')}: {stats.averageCycleLength} {t('home.days')}</p>}
        </div>
      </section>
      <Disclaimer>{t('common.estimateNote')}</Disclaimer>
      <h2>{t('home.quick')}</h2>
      <div className="quick-grid">
        <Link to="/tracker" className="quick pink"><CalendarIcon size={28} /><span>{t('home.logPeriod')}</span></Link>
        <Link to="/chat" className="quick lav"><ChatIcon size={28} /><span>{t('home.askAi')}</span></Link>
        <Link to="/voice" className="quick purple"><MicIcon size={28} /><span>{t('home.voice')}</span></Link>
      </div>
      <section className="card tip"><strong>💡 {t('home.tip')}</strong><p>{t('home.tipText')}</p></section>
    </div>
  );
}
