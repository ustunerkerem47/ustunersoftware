import { useLang } from '../i18n.jsx'
import { site } from '../content/site.js'
import { web, contact } from '../content/websitesi.js'

export default function WebSitesi() {
  const { lang } = useLang()
  const w = web[lang]
  const mail = `mailto:${site.email}?subject=${encodeURIComponent(w.mailSubject)}`
  const wa = (text) => `${contact.wa}?text=${encodeURIComponent(text)}`

  return (
    <div className="ws">
      <section className="ws-hero">
        <div className="wrap">
          <p className="label">{w.kind}</p>
          <h1 className="ws-title">{w.title}</h1>
          <p className="lead">{w.lead}</p>
          <div className="btns">
            <a className="btn primary" href={wa(w.waText(w.packages[1].name))} target="_blank" rel="noopener">{w.ctaWa}</a>
            <a className="text-link" href={mail}>{w.ctaMail}</a>
          </div>
        </div>
      </section>

      <section className="ws-prices" id="paketler">
        <div className="wrap">
          <h2 className="section-title">{w.pricesTitle}</h2>
          <p className="section-lead">{w.pricesLead}</p>
          <div className="price-grid">
            {w.packages.map((p) => (
              <article key={p.id} className="price-col">
                <h3>{p.name}</h3>
                <p className="price"><b>{w.currency(p.price)}</b><span>{w.once}</span></p>
                <p className="price-text">{p.text}</p>
                <ul className="price-facts">
                  <li>{w.pagesN(p.pages)}</li>
                  <li>{w.days(p.days)}</li>
                  <li>{w.revs(p.revs)}</li>
                </ul>
                <ul className="price-items">
                  {p.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
                <a className="btn" href={wa(w.waText(p.name))} target="_blank" rel="noopener">{w.choose}</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ws-steps">
        <div className="wrap">
          <h2 className="section-title">{w.stepsTitle}</h2>
          <ol className="steps">
            {w.steps.map((s, i) => (
              <li key={s.t}>
                <span className="step-n">{i + 1}</span>
                <h4>{s.t}</h4>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ws-more">
        <div className="wrap ws-two">
          <div>
            <h2 className="section-title">{w.needTitle}</h2>
            <ul className="need">
              {w.need.map((n) => <li key={n}>{n}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="section-title">{w.faqTitle}</h2>
            <div className="depts">
              {w.faq.map((f) => (
                <details key={f.q} className="dept">
                  <summary><span>{f.q}</span></summary>
                  <p className="faq-a">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="contact" id="iletisim-web">
        <div className="wrap">
          <h2 className="section-title">{w.contactTitle}</h2>
          <p className="section-lead">{w.contactText}</p>
          <dl className="ws-contact">
            <div><dt>{w.phoneLabel}</dt><dd><a href={`tel:${contact.tel}`}>{contact.phone}</a></dd></div>
            <div><dt>{w.waLabel}</dt><dd><a href={contact.wa} target="_blank" rel="noopener">{contact.phone}</a></dd></div>
            <div><dt>{w.mailLabel}</dt><dd><a href={mail}>{site.email}</a></dd></div>
          </dl>
        </div>
      </section>
    </div>
  )
}
