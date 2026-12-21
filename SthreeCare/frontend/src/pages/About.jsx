import { useApp } from '../hooks/AppContext';
import { HeroArt } from '../components/Icons';

export default function About() {
  const { t } = useApp();
  return (
    <div className="stack">
      <h1>{t('about.title')}</h1>
      <HeroArt />
      <section className="card"><p>{t('about.p1')}</p><p>{t('about.p2')}</p></section>
      <section className="card"><h2>{t('about.mission')}</h2><p>{t('about.missionText')}</p></section>
      <section className="card warn-card"><p>⚠ {t('about.emergency')}</p></section>
      <p className="muted small-text">{t('about.version')} 1.0.0</p>
    </div>
  );
}
