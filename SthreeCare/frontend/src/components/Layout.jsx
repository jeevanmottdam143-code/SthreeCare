import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../hooks/AppContext';
import { usePWA } from '../hooks/usePWA';
import LangToggle from './LangToggle';
import { HomeIcon, CalendarIcon, ChatIcon, BookIcon, MoreIcon, Logo } from './Icons';

export default function Layout() {
  const { t } = useApp();
  const { online, needRefresh, update } = usePWA();
  const loc = useLocation();
  const nav = useNavigate();
  const root = ['/home', '/tracker', '/chat', '/learn', '/more'].includes(loc.pathname);

  const items = [
    { to: '/home', label: t('nav.home'), Icon: HomeIcon },
    { to: '/tracker', label: t('nav.tracker'), Icon: CalendarIcon },
    { to: '/chat', label: t('nav.chat'), Icon: ChatIcon },
    { to: '/learn', label: t('nav.learn'), Icon: BookIcon },
    { to: '/more', label: t('nav.more'), Icon: MoreIcon },
  ];

  return (
    <div className="shell">
      <header className="topbar">
        {root ? <div className="brand"><Logo size={32} /><span>{t('appName')}</span></div>
          : <button className="icon-btn" onClick={() => nav(-1)} aria-label={t('common.back')}>←</button>}
        <LangToggle />
      </header>
      {!online && <div className="banner warn" role="status">{t('common.offlineNote')}</div>}
      {needRefresh && (
        <div className="banner info" role="status">
          {t('settings.update')} <button className="link-btn" onClick={update}>{t('settings.updateBtn')}</button>
        </div>
      )}
      <main className="content"><Outlet /></main>
      <nav className="bottom-nav" aria-label="Main">
        {items.map(({ to, label, Icon }) => (
          <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'active' : '')}>
            <Icon size={24} /><span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
