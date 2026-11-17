import { Link, useLocation } from "react-router-dom";
import "./NotFound.css";

const DIVISIONS = [
  { to: "/services", name: "Bravelion Services", desc: "NDT, asset integrity and engineering support" },
  { to: "/estates", name: "Bravelion Estates & Development", desc: "Real estate projects across Nigeria" },
  { to: "/training", name: "Bravelion Training & Consulting", desc: "NDT, HSE and leadership certification" },
  { to: "/energy", name: "Bravelion Energy", desc: "Oil and gas advisory and energy infrastructure" },
];

// Ultrasonic A-scan: initial pulse at the left, then only baseline noise.
// The gate marks where a back-wall echo would normally appear.
const TRACE =
  "M24 232 L46 232 L52 48 L58 252 L64 150 L70 238 L76 205 L82 236 L90 222 L98 234 L108 227 " +
  "L120 233 L134 229 L148 234 L162 230 L176 235 L190 231 L204 234 L218 229 L232 233 L246 230 " +
  "L260 234 L274 231 L288 235 L302 230 L316 234 L330 231 L344 233 L358 229 L372 234 L386 231 " +
  "L400 234 L414 230 L428 233 L442 231 L456 232";

export default function NotFound() {
  const { pathname } = useLocation();

  return (
    <main className="nf">
      <div className="nf__inner">
        <div className="nf__intro">
          <h1 className="nf__title">Page not found</h1>
          <p className="nf__lead">
            There is no page at this address. The link may be mistyped, or the page
            may have moved. Start from the home page or choose a division below.
          </p>
          <div className="nf__actions">
            <Link to="/" className="nf__btn nf__btn--primary">Back to home</Link>
            <Link to="/contact" className="nf__btn nf__btn--ghost">Contact us</Link>
          </div>
        </div>

        <figure className="nf__scope">
          <svg
            className="nf__svg"
            viewBox="0 0 480 300"
            role="img"
            aria-label="Ultrasonic test screen showing the initial pulse and no returning echo"
          >
            <g className="nf__grid" aria-hidden="true">
              {Array.from({ length: 11 }, (_, i) => (
                <line key={`v${i}`} x1={24 + i * 43.2} y1="20" x2={24 + i * 43.2} y2="280" />
              ))}
              {Array.from({ length: 7 }, (_, i) => (
                <line key={`h${i}`} x1="24" y1={20 + i * 43.33} x2="456" y2={20 + i * 43.33} />
              ))}
            </g>

            <g className="nf__gate">
              <line x1="330" y1="140" x2="426" y2="140" />
              <line x1="330" y1="130" x2="330" y2="150" />
              <line x1="426" y1="130" x2="426" y2="150" />
              <text x="378" y="172" textAnchor="middle">No echo in gate</text>
            </g>

            <path className="nf__trace" d={TRACE} pathLength="1" />
          </svg>

          <figcaption>
            <dl className="nf__readout">
              <div>
                <dt>Address requested</dt>
                <dd className="nf__path" title={pathname}>{pathname}</dd>
              </div>
              <div>
                <dt>Result</dt>
                <dd>404, no page here</dd>
              </div>
            </dl>
          </figcaption>
        </figure>

        <nav className="nf__paths" aria-label="Bravelion divisions">
          <h2 className="nf__paths-title">Or go straight to a division</h2>
          <ul>
            {DIVISIONS.map((d) => (
              <li key={d.to}>
                <Link to={d.to} className="nf__row">
                  <span className="nf__row-name">{d.name}</span>
                  <span className="nf__row-desc">{d.desc}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
