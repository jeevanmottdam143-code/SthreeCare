import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../hooks/AppContext';
import { MicIcon, BookIcon, GearIcon, InfoIcon } from '../components/Icons';

export default function More() {
  const { t, user, logout } = useApp();
  const nav = useNavigate();
  return (
    <div className="stack">
      <h1>{t('nav.more')}</h1>
      <ul className="menu">
        <li><Link to="/voice"><MicIcon /> {t('voice.title')}</Link></li>
        <li><Link to="/products"><BookIcon /> {t('products.title')}</Link></li>
        <li><Link to="/settings"><GearIcon /> {t('settings.title')}</Link></li>
        <li><Link to="/about"><InfoIcon /> {t('about.title')}</Link></li>
      </ul>
      {user ? <button className="btn ghost big" onClick={() => { logout(); nav('/', { replace: true }); }}>{t('common.logout')}</button>
        : <Link className="btn big" to="/login">{t('auth.login')}</Link>}
    </div>
  );
}
