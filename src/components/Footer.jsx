import { Link } from 'react-router-dom'
import { Wordmark } from './Logo.jsx'
import { useLang } from '../i18n.jsx'
import { site, joinMail } from '../content/site.js'
import { web } from '../content/websitesi.js'

export default function Footer() {
  const { t, lang } = useLang()
  const f = t.footer
  const year = 2026
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <Wordmark />
            <p>{f.tagline}</p>
          </div>
          <div className="footer-cols">
            <div>
              <h4>{f.apps}</h4>
              <Link to="/huma">HÜMA</Link>
              <Link to="/defteria">Defteria</Link>
              <a href="/ala/">ALÂ</a>
              <a href="/netliq/">Netliq</a>
              <a href="/dersliq/">Dersliq</a>
              <Link to="/#vega">VEGA</Link>
              <Link to="/web-sitesi">{web[lang].nav}</Link>
            </div>
            <div>
              <h4>{f.support}</h4>
              <Link to="/huma/hesap-silme">{f.humaDeletion}</Link>
              <Link to="/defteria/hesap-silme">{f.defteriaDeletion}</Link>
              <Link to="/hesap-silme/netliq">{f.netliqDeletion}</Link>
              <Link to="/hesap-silme/dersliq">{f.dersliqDeletion}</Link>
              <a href={joinMail(t.home.team.mailSubject)}>{f.join}</a>
              <Link to="/#iletisim">{f.contact}</Link>
            </div>
            <div>
              <h4>{f.legal}</h4>
              <Link to="/gizlilik/huma">{f.humaPrivacy}</Link>
              <Link to="/gizlilik/defteria">{f.defteriaPrivacy}</Link>
              <a href="/ala/gizlilik/">{f.alaPrivacy}</a>
              <Link to="/gizlilik/netliq">{f.netliqPrivacy}</Link>
              <Link to="/gizlilik/dersliq">{f.dersliqPrivacy}</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {year} {f.rights}</span>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </div>
    </footer>
  )
}
