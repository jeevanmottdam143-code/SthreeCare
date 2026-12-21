import { Link, Navigate } from 'react-router-dom';
import { useApp } from '../hooks/AppContext';
import LangToggle from '../components/LangToggle';
import { HeroArt, Logo, CalendarIcon, ChatIcon, MicIcon, BookIcon } from '../components/Icons';

export default function Welcome() {
  const { t, user } = useApp();
  if (user) return <Navigate to="/home" replace />;
  const feats = [[CalendarIcon, 'welcome.f1'], [ChatIcon, 'welcome.f2'], [MicIcon, 'welcome.f3'], [BookIcon, 'welcome.f4']];
  return (
    <div className="page-plain welcome">
      <div className="welcome-top"><div className="brand"><Logo size={36} /><span>{t('appName')}</span></div><LangToggle /></div>
      <HeroArt />
      <h1>{t('welcome.title')}</h1>
      <p className="muted">{t('welcome.subtitle')}</p>
      <ul className="feat-list">
        {feats.map(([Icon, k]) => <li key={k}><span className="feat-ic"><Icon size={22} /></span>{t(k)}</li>)}
      </ul>
      <Link className="btn big" to="/register">{t('welcome.start')}</Link>
      <Link className="btn ghost big" to="/login">{t('welcome.haveAccount')}</Link>
    </div>
  );
}
