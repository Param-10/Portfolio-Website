import { Check, Copy, Mail, MapPin } from "lucide-react";
import { connect } from "../data/connect";

export default function ConnectPage() {
  return (
    <div className="connect-page">
      <a className="connect-skip" href="#connect-content">Skip to contact links</a>
      <main id="connect-content" className="connect-layout" tabIndex={-1}>
        <header className="connect-identity">
          <picture className="connect-portrait">
            <source srcSet={connect.portrait.optimizedSrc} type="image/webp" />
            <img
              src={connect.portrait.src}
              alt="Paramveer Singh Bhele"
              width={connect.portrait.width}
              height={connect.portrait.height}
              decoding="async"
            />
          </picture>
          <h1>{connect.name}</h1>
          <p className="connect-education">{connect.education}</p>
          <p className="connect-focus">{connect.focus}</p>
          <p className="connect-opportunity">
            <span className="connect-status-dot" aria-hidden="true" />
            <span>{connect.opportunity}</span>
          </p>
        </header>

        <nav className="connect-actions" aria-label="Professional links">
          {connect.cards.map(({ title, href, icon: Icon, external, theme }) => (
            <a
              key={title}
              className={`connect-card connect-card-${theme}`}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
            >
              <span className="connect-button-content">
                <Icon className="connect-card-icon" size={24} strokeWidth={1.8} aria-hidden="true" />
                <span className="connect-card-title">{title}</span>
              </span>
              {external ? <span className="connect-sr-only"> (opens in a new tab)</span> : null}
            </a>
          ))}
        </nav>

        <section className="connect-contact" aria-label="Contact details">
          <div className="connect-email-row">
            <Mail className="connect-contact-icon" size={20} strokeWidth={1.7} aria-hidden="true" />
            <a id="connect-email" className="connect-email" href={`mailto:${connect.email}`}>{connect.email}</a>
            <div className="connect-copy-wrap">
              <button
                id="connect-copy-email"
                className="connect-copy"
                type="button"
                aria-label="Copy email address"
                aria-describedby="connect-copy-message"
                disabled
              >
                <Copy className="connect-copy-icon" size={17} strokeWidth={1.7} aria-hidden="true" />
                <Check className="connect-copied-icon" size={18} strokeWidth={2} aria-hidden="true" />
              </button>
              <span id="connect-copy-message" className="connect-copy-message" role="status" aria-live="polite" aria-atomic="true" />
            </div>
          </div>
          <p className="connect-location">
            <MapPin className="connect-contact-icon" size={20} strokeWidth={1.7} aria-hidden="true" />
            <span>{connect.location}</span>
          </p>
        </section>
      </main>
    </div>
  );
}
