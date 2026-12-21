import { useApp } from '../hooks/AppContext';
import { translations } from '../translations';
import Disclaimer from '../components/Disclaimer';

export default function Products() {
  const { t, lang } = useApp();
  const L = translations[lang];
  return (
    <div className="stack">
      <h1>{t('products.title')}</h1>
      <p className="muted">{t('products.subtitle')}</p>
      {L.productTypes.list.map((p) => (
        <section key={p.n} className="card product">
          <h2>{p.n}</h2>
          <p><span className="tag good">{t('products.pros')}</span> {p.pros}</p>
          <p><span className="tag bad">{t('products.cons')}</span> {p.cons}</p>
          <p><span className="tag eco">♻ {t('products.disposal')}</span> {p.disposal}</p>
        </section>
      ))}
      <Disclaimer>{t('chat.disclaimer')}</Disclaimer>
    </div>
  );
}
