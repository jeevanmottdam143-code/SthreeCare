import { useCallback, useEffect, useState } from 'react';
import { useApp } from '../hooks/AppContext';
import { api } from '../services/api';
import Calendar from '../components/Calendar';
import Disclaimer from '../components/Disclaimer';
import Toast from '../components/Toast';
import { PlusIcon, EditIcon, TrashIcon } from '../components/Icons';

const iso = (d) => (d ? new Date(d).toISOString().slice(0, 10) : '');
const EMPTY = { startDate: '', endDate: '', flow: '', notes: '' };

export default function Tracker() {
  const { t, lang, settings } = useApp();
  const [records, setRecords] = useState([]);
  const [stats, setStats] = useState(null);
  const [form, setForm] = useState(null); // null = hidden, {id?,...}
  const [err, setErr] = useState('');
  const [toast, setToast] = useState('');
  const [loading, setLoading] = useState(true);
  const locale = lang === 'te' ? 'te-IN' : 'en-IN';
  const fmt = (d) => new Date(d).toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

  const load = useCallback(async () => {
    try { const d = await api.periods(); setRecords(d.records); setStats(d.stats); setErr(''); }
    catch (e) { setErr(e.message === 'NETWORK' ? t('common.offlineNote') : e.message); }
    finally { setLoading(false); }
  }, [t]);
  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const save = async (e) => {
    e.preventDefault();
    if (!form.startDate) return;
    if (form.endDate && form.endDate < form.startDate) return setErr(t('tracker.endBeforeStart'));
    const body = { startDate: form.startDate, endDate: form.endDate || null, flow: form.flow, notes: form.notes };
    try {
      if (form.id) await api.updatePeriod(form.id, body); else await api.addPeriod(body);
      setForm(null); setErr(''); setToast(t('tracker.saved')); load();
    } catch (x) { setErr(x.message === 'NETWORK' ? t('common.offlineNote') : x.message); }
  };
  const remove = async (id) => {
    if (!window.confirm(t('tracker.confirmDelete'))) return;
    try { await api.deletePeriod(id); load(); } catch (x) { setErr(x.message); }
  };
  const edit = (r) => setForm({ id: r._id, startDate: iso(r.startDate), endDate: iso(r.endDate), flow: r.flow || '', notes: r.notes || '' });
  const today = new Date().toISOString().slice(0, 10);

  return (
    <div className="stack">
      <div className="row-between"><h1>{t('tracker.title')}</h1>
        <button className="btn small" onClick={() => { setErr(''); setForm({ ...EMPTY, startDate: today }); }}><PlusIcon size={18} /> {t('tracker.add')}</button>
      </div>
      <Disclaimer>{t('tracker.disclaimer')}</Disclaimer>
      {err && !form && <p className="error" role="alert">{err}</p>}

      {form && (
        <form className="card form" onSubmit={save}>
          <label>{t('tracker.start')}<input type="date" required max={today} value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} /></label>
          <label>{t('tracker.end')}<input type="date" min={form.startDate} value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} /></label>
          <fieldset><legend>{t('tracker.flow')}</legend>
            <div className="chips">
              {['light', 'medium', 'heavy'].map((f) => (
                <button type="button" key={f} className={`chip ${form.flow === f ? 'on' : ''}`} aria-pressed={form.flow === f} onClick={() => setForm({ ...form, flow: form.flow === f ? '' : f })}>{t(`tracker.${f}`)}</button>
              ))}
            </div>
          </fieldset>
          <label>{t('tracker.notes')}<textarea rows={2} maxLength={500} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></label>
          {err && <p className="error" role="alert">{err}</p>}
          <div className="row-gap"><button className="btn">{t('common.save')}</button><button type="button" className="btn ghost" onClick={() => { setForm(null); setErr(''); }}>{t('common.cancel')}</button></div>
        </form>
      )}

      <div className="stat-row">
        <div className="card stat"><span className="label">{t('tracker.avgCycle')}</span><strong>{stats?.averageCycleLength ?? stats?.cycleLengthUsed ?? settings?.defaultCycleLength ?? 28}<small> {t('home.days')}</small></strong></div>
        <div className="card stat"><span className="label">{t('tracker.avgPeriod')}</span><strong>{stats?.averagePeriodLength ?? '-'}{stats?.averagePeriodLength && <small> {t('home.days')}</small>}</strong></div>
      </div>
      <div className="card"><span className="label">{t('tracker.next')}</span>
        <p className="big-text">{stats?.nextPeriodEstimate ? fmt(stats.nextPeriodEstimate) : '-'}</p>
        {stats && <small className="muted">{t('tracker.basedOn', { n: stats.basedOnCycles, d: stats.cycleLengthUsed })}</small>}
      </div>

      <Calendar records={records} stats={stats} />

      <h2>{t('tracker.history')}</h2>
      {loading ? <p>{t('common.loading')}</p> : records.length === 0 ? <p className="muted">{t('tracker.none')}</p> : (
        <ul className="list">
          {records.map((r) => (
            <li key={r._id} className="card record">
              <div>
                <strong>{fmt(r.startDate)} → {r.endDate ? fmt(r.endDate) : t('tracker.ongoing')}</strong>
                <div className="muted small-text">{r.flow && t(`tracker.${r.flow}`)}{r.flow && r.notes ? ' · ' : ''}{r.notes}</div>
              </div>
              <div className="row-gap">
                <button className="icon-btn" onClick={() => edit(r)} aria-label={t('common.edit')}><EditIcon size={20} /></button>
                <button className="icon-btn danger" onClick={() => remove(r._id)} aria-label={t('common.delete')}><TrashIcon size={20} /></button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <Toast message={toast} onDone={() => setToast('')} />
    </div>
  );
}
