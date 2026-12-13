import type { CSSProperties } from "react";
import { Calculator } from "../components/Calculator";
import { Compare } from "../components/Compare";
import { Features } from "../components/Features";
import { LivePhone } from "../components/LivePhone";
import { Check, Plus, Ticks } from "../components/Icon";
import { Layout } from "../components/Layout";
import { reveal } from "../components/reveal";
import { WhatsAppLink, whatsappNumber } from "../components/WhatsAppLink";
import { useLocale } from "../i18n/locale";

const integrations = [
  ["whatsapp.png", "WhatsApp"],
  ["gmail.jpg", "Gmail"],
  ["google-calendar.jpg", "Google Calendar"],
  ["outlook.jpg", "Outlook"],
];

export function Home() {
  const { t } = useLocale();
  const { sub } = t.hero;

  return (
    <Layout>
      <main>
        <section className="hero">
          <div className="wrap">
            <h1>
              {t.hero.title.before}
              <span className="nw">
                <em>
                  {t.hero.title.highlight}
                  <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
                    <path
                      d="M3 13 C 60 5, 120 6, 170 9 S 260 15, 297 6"
                      pathLength={1}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                </em>
                {t.hero.title.after}
                <Ticks label={t.hero.seen} />
              </span>
            </h1>
            <p className="sub">
              {sub.before}
              <strong>{sub.highlight}</strong>
              {sub.after}
            </p>
            <WhatsAppLink className="btn big">{t.hero.cta}</WhatsAppLink>
            <p className="works">
              <span>{t.hero.worksWith}</span>
              <span className="icons">
                {integrations.map(([icon, name]) => (
                  <img key={icon} src={`/icons/${icon}`} alt={name} title={name} />
                ))}
              </span>
            </p>
          </div>
          <LivePhone />
        </section>

        <section className="sec" id="what">
          <div className="wrap">
            <div className="section-title" ref={reveal}>
              <h2>{t.modes.title}</h2>
              <img src="/illustrations/phone-hand.webp" alt="" loading="lazy" />
            </div>
            <Features />
          </div>
        </section>

        <section className="sec calc-sec" id="calculator">
          <div className="wrap">
            <img src="/illustrations/time.webp" alt="" width="1254" height="1254" loading="lazy" ref={reveal} />
            <div>
              <h2 ref={reveal}>{t.calculator.title}</h2>
              <Calculator />
            </div>
          </div>
        </section>

        <section className="sec cc" id="showcase">
          <div className="wrap">
            <div className="section-title" ref={reveal}>
              <h2>
                {t.showcase.title} <span>{t.showcase.subtitle}</span>
              </h2>
              <img src="/illustrations/handover.webp" alt="" loading="lazy" />
            </div>
            <div className="cc-stage" ref={reveal}>
              <Compare />
            </div>
          </div>
        </section>

        <section className="priv" id="privacy">
          <div className="wrap">
            <img className="art" loading="lazy" src="/illustrations/lock.webp" alt="" ref={reveal} />
            <div ref={reveal}>
              <h2>
                {t.privacy.title} <span>{t.privacy.subtitle}</span>
              </h2>
              <ul>
                {t.privacy.promises.map((promise, index) => (
                  <li key={promise} ref={reveal} style={{ "--i": index + 2 } as CSSProperties}>
                    <Check />
                    {promise}
                  </li>
                ))}
              </ul>
              <a className="seal" href="/privacy">
                <i>GDPR</i>
                {t.privacy.gdpr}
              </a>
            </div>
          </div>
        </section>

        <section className="sec price" id="pricing">
          <div className="wrap">
            <h2 ref={reveal}>{t.pricing.title}</h2>
            <div className="plans">
              {t.pricing.plans.map((plan, index) => (
                <article
                  key={plan.name}
                  className={`plan ${index === 1 ? "rec" : ""}`}
                  ref={reveal}
                  style={{ "--i": index } as CSSProperties}
                >
                  {index === 1 && <span className="rb">{t.pricing.recommended}</span>}
                  <h3>{plan.name}</h3>
                  <p className="who">{plan.audience}</p>
                  <p className="amt">
                    <bdi dir="ltr">{plan.price}</bdi>
                    <small>{t.pricing.month}</small>
                  </p>
                  <ul>
                    {plan.features.map((feature) => (
                      <li key={feature}>
                        <Check />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <WhatsAppLink className={`btn ${index === 1 ? "" : "dark"}`}>{t.pricing.cta}</WhatsAppLink>
                </article>
              ))}
            </div>
            <p className="plans-note">{t.pricing.note}</p>
          </div>
        </section>

        <section className="sec faq-sec" id="faq">
          <div className="wrap">
            <h2 ref={reveal}>{t.faq.title}</h2>
            <div className="faq">
              {t.faq.items.map((item, index) => (
                <details key={item.q} ref={reveal} style={{ "--i": index } as CSSProperties}>
                  <summary>
                    {item.q}
                    <i>
                      <Plus />
                    </i>
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="final">
          <img src="/illustrations/sent.webp" alt="" loading="lazy" width="1254" height="1254" />
          <div className="wrap" ref={reveal}>
            <div>
              <h2>{t.final.title}</h2>
              <div className="final-contact">
                <WhatsAppLink className="btn big">{t.hero.cta}</WhatsAppLink>
                <bdi dir="ltr">{whatsappNumber}</bdi>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
