import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Welcome from './pages/Welcome';
import Register from './pages/Register';
import Login from './pages/Login';
import Home from './pages/Home';
import Tracker from './pages/Tracker';
import Chat from './pages/Chat';
import Learn from './pages/Learn';
import Products from './pages/Products';
import Voice from './pages/Voice';
import Settings from './pages/Settings';
import About from './pages/About';
import More from './pages/More';

const P = ({ children }) => <ProtectedRoute>{children}</ProtectedRoute>;

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route element={<Layout />}>
        {/* Educational pages are public so they work offline without sign-in */}
        <Route path="/learn" element={<Learn />} />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<About />} />
        <Route path="/more" element={<More />} />
        <Route path="/home" element={<P><Home /></P>} />
        <Route path="/tracker" element={<P><Tracker /></P>} />
        <Route path="/chat" element={<P><Chat /></P>} />
        <Route path="/voice" element={<P><Voice /></P>} />
        <Route path="/settings" element={<P><Settings /></P>} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
