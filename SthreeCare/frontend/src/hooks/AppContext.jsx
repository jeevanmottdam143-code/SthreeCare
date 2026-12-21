import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api, tokenStore } from '../services/api';
import { translate } from '../translations';

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

const LANG_KEY = 'sc_lang';
const USER_KEY = 'sc_user'; // only id + name, no records
const readUser = () => { try { return JSON.parse(localStorage.getItem(USER_KEY)); } catch { return null; } };
const saveUser = (u) => { try { localStorage.setItem(USER_KEY, JSON.stringify({ id: u.id, name: u.name })); } catch { /* ignore */ } };
const clearUser = () => { try { localStorage.removeItem(USER_KEY); } catch { /* ignore */ } };
const readLang = () => { try { return localStorage.getItem(LANG_KEY) || 'en'; } catch { return 'en'; } };

export function AppProvider({ children }) {
  const [lang, setLangState] = useState(readLang);
  const [user, setUser] = useState(null);
  const [settings, setSettings] = useState(null);
  const [booting, setBooting] = useState(!!tokenStore.get());

  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem(LANG_KEY, lang); } catch { /* ignore */ }
  }, [lang]);

  useEffect(() => {
    if (!tokenStore.get()) return;
    api.me()
      .then((d) => { setUser(d.user); setSettings(d.settings); saveUser(d.user); if (d.settings?.language) setLangState(d.settings.language); })
      .catch((e) => {
        if (e.status === 401) { tokenStore.clear(); clearUser(); }
        else if (e.message === 'NETWORK') { const u = readUser(); if (u) setUser(u); } // offline: reuse minimal cached identity
      })
      .finally(() => setBooting(false));
  }, []);

  const setLang = useCallback((l) => {
    setLangState(l);
    if (tokenStore.get()) api.updateSettings({ language: l }).then((d) => setSettings(d.settings)).catch(() => {});
  }, []);

  const handleAuth = useCallback((data) => {
    tokenStore.set(data.token);
    saveUser(data.user);
    setUser(data.user);
    setSettings(data.settings);
    if (data.settings?.language) setLangState(data.settings.language);
  }, []);

  const logout = useCallback(() => {
    tokenStore.clear();
    clearUser();
    setUser(null);
    setSettings(null);
  }, []);

  const t = useCallback((key, vars) => translate(lang, key, vars), [lang]);

  const value = useMemo(
    () => ({ lang, setLang, user, settings, setSettings, handleAuth, logout, t, booting }),
    [lang, setLang, user, settings, handleAuth, logout, t, booting]
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
