import { Link } from 'react-router-dom'
import { Phone, Tablet, HumaScreen, DefteriaScreen } from '../components/Devices.jsx'
import { Status } from '../components/Bits.jsx'
import { Mark } from '../components/Logo.jsx'
import { useLang } from '../i18n.jsx'
import { site, joinMail } from '../content/site.js'
import { departments } from '../content/team.js'

function PlayBadge({ href, alt }) {
  return (
    <a className="play-badge" href={href} target="_blank" rel="noopener">
      <img src="/google-play-rozet.png" alt={alt} width="160" height="48" />
    </a>
  )
}

export default function Home() {
  const { t, lang } = useLang()
  const h = t.home
  const small = [
    { id: 'mardin', name: 'Mardin Dünyası', c: h.mardin, kind: 'beta', open: '/indir/mardin' },
    { id: 'ala', name: 'ALÂ', c: h.ala, kind: 'live', open: '/ala/', privacy: '/ala/gizlilik/', ext: true },
    { id: 'netliq', name: 'Netliq', c: h.netliq, kind: 'beta', open: '/netliq/', privacy: '/gizlilik/netliq' },
    { id: 'dersliq', name: 'Dersliq', c: h.dersliq, kind: 'beta', open: '/dersliq/', privacy: '/gizlilik/dersliq' },
    { id: 'vega', name: 'VEGA', c: h.vega, kind: 'dev' },
  ]

  return (
    <>
      <section className="hero">
        <div className="hero-in">
          <div className="hero-text">
            <h1 className="display">
              <span>{h.title1}</span>
              <span>{h.title2}</span>
            </h1>
            <p className="lead">{h.lead}</p>
            <div className="btns">
              <Link className="btn primary" to="/#uygulamalar">{h.ctaApps}</Link>
              <Link className="text-link" to="/#iletisim">{h.ctaContact}</Link>
            </div>
          </div>

          <figure className="hero-print" aria-label="HÜMA">
            <div className="mat">
              <Phone width={270}>
                <HumaScreen kind="list" />
              </Phone>
            </div>
            <figcaption className="wall-label">
              <span>HÜMA</span>
              <span>{h.huma.status}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="apps" id="uygulamalar">
        <div className="wrap">
          <article className="app-feature">
            <div className="app-copy">
              <p className="label">{h.huma.kind}</p>
              <h2 className="app-name">HÜMA</h2>
              <p className="app-tag">{h.huma.tagline}</p>
              <p className="app-text">{h.huma.text}</p>
              <div className="btns">
                <Link className="btn primary" to="/huma">{t.common.more}</Link>
                <PlayBadge href={site.huma.play} alt={t.common.playBadge} />
              </div>
              <Status kind="live">{h.huma.status}</Status>
            </div>
            <div className="app-art dark-stage">
              <div className="phones-pair">
                <Phone width={230} className="back">
                  <HumaScreen kind="chat" />
                </Phone>
                <Phone width={250} className="front">
                  <HumaScreen kind="secret" />
                </Phone>
              </div>
            </div>
          </article>

          <article className="app-feature rev">
            <div className="app-copy">
              <p className="label">{h.defteria.kind}</p>
              <h2 className="app-name">Defteria</h2>
              <p className="app-tag">{h.defteria.tagline}</p>
              <p className="app-text">{h.defteria.text}</p>
              <div className="btns">
                <Link className="btn primary" to="/defteria">{t.common.more}</Link>
                <PlayBadge href={site.defteria.play} alt={t.common.playBadge} />
              </div>
              <Status kind="live">{h.defteria.status}</Status>
            </div>
            <div className="app-art paper-stage">
              <Tablet width={600}>
                <DefteriaScreen kind="pen" />
              </Tablet>
            </div>
          </article>

          <div className="index">
            {small.map((a) => (
              <div key={a.id} className="index-row">
                <span id={a.id} className="capa" />
                <h3>{a.name}</h3>
                <div className="index-body">
                  <p className="index-tag">{a.c.tagline}</p>
                  <p className="index-text">{a.c.text}</p>
                  <Status kind={a.kind}>{a.c.status || t.status.dev}</Status>
                </div>
                <div className="index-act">
                  {a.open && (
                    <a className="btn" href={a.open}>{a.c.open}</a>
                  )}
                  {a.privacy && (a.ext
                    ? <a className="text-link" href={a.privacy}>{h.ala.privacy}</a>
                    : <Link className="text-link" to={a.privacy}>{h.ala.privacy}</Link>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about" id="hakkimizda">
        <div className="wrap">
          <h2 className="statement">
            <span>{h.about.title}</span>
            <span>{h.about.title2}</span>
          </h2>
          <p className="about-text dropcap">{h.about.text}</p>
          <div className="values">
            {h.about.values.map((v) => (
              <div key={v.title} className="value">
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="team" id="ekip">
        <div className="wrap">
          <div className="team-head">
            <h2 className="section-title">{h.team.title}</h2>
            <p className="section-lead">{h.team.lead} {h.join.text}</p>
          </div>

          <div className="team-grid">
            <div className="founder stock">
              <span className="org-av"><Mark size={34} /></span>
              <h3>{h.team.founder.name}</h3>
              <p className="founder-role">{h.team.founder.role}</p>
              <p>{h.team.founder.text}</p>
              <a className="btn primary" href={joinMail(h.team.mailSubject)}>{h.team.cta}</a>
              <a className="text-link" href={joinMail(h.team.mailSubject)}>{site.email}</a>
            </div>

            <div className="depts">
              {departments.map((d) => (
                <details key={d.tr} className="dept">
                  <summary>
                    <span>{d[lang]}</span>
                    <span className="dept-n">{d.members.length}</span>
                  </summary>
                  <ul>
                    {d.members.map(([name, tr, en], i) => (
                      <li key={name + i}>
                        <b>{name}</b>
                        <span>{lang === 'tr' ? tr : en}</span>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="contact" id="iletisim">
        <div className="wrap">
          <h2 className="section-title">{h.contact.title}</h2>
          <p className="section-lead">{h.contact.text}</p>
          <a className="mail-big" href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </section>
    </>
  )
}
