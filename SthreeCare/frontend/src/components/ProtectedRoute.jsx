import { Navigate } from 'react-router-dom';
import { useApp } from '../hooks/AppContext';
import { tokenStore } from '../services/api';

export default function ProtectedRoute({ children }) {
  const { user, booting, t } = useApp();
  if (booting) return <div className="center-screen">{t('common.loading')}</div>;
  if (!user && !tokenStore.get()) return <Navigate to="/login" replace />;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}
