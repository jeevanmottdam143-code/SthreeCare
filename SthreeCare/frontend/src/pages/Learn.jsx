import { Link } from 'react-router-dom';
import { useApp } from '../hooks/AppContext';
import { translations } from '../translations';
import { SectionArt } from '../components/Icons';
import Disclaimer from '../components/Disclaimer';

export default function Learn() {
  const { t, lang } = useApp();
  const L = translations[lang];
  return (
    <div className="stack">
      <h1>{t('hygiene.title')}</h1>
      <p className="muted">{t('hygiene.subtitle')} · {t('hygiene.offline')}</p>
      {Object.entries(L.sections).map(([id, s]) => (
        <section key={id} className="card section">
          <div className="section-head"><SectionArt name={s.icon} /><h2>{s.title}</h2></div>
          {s.items.map((it) => (
            <details key={it.h} className="acc">
              <summary>{it.h}</summary>
              <p>{it.p}</p>
            </details>
          ))}
        </section>
      ))}
      <section className="card">
        <h2>{L.myths.title}</h2>
        {L.myths.list.map((x) => (
          <div key={x.m} className="myth">
            <p className="myth-m">✗ {x.m}</p>
            <p className="myth-f">✓ {x.f}</p>
          </div>
        ))}
      </section>
      <section className="card warn-card">
        <h2>⚠ {L.redflags.title}</h2>
        <ul>{L.redflags.list.map((x) => <li key={x}>{x}</li>)}</ul>
      </section>
      <Link to="/products" className="btn big">{t('products.title')} →</Link>
      <Disclaimer>{t('chat.disclaimer')}</Disclaimer>
    </div>
  );
}
