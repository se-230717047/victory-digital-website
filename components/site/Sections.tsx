"use client";

import { useSite, Arrow, Figure } from "./ui";
import { CONTACT_EMAIL } from "@/lib/site-content";

function Title({ a, em, b, highlight = false, className = "h-section" }: { a: string; em: string; b?: string; highlight?: boolean; className?: string }) {
  return (
    <h2 className={`display ${className}`}>
      {a} {highlight ? <em>{em}</em> : em}
      {b ? <> {b}</> : null}
    </h2>
  );
}

export function Hero() {
  const { c, setSelectedService } = useSite();
  const h = c.hero;
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <p className="eyebrow">{h.eyebrow}</p>
            <h1 className="display h-hero">
              {h.titleA} <em>{h.titleEm}</em> {h.titleB}
            </h1>
            <p className="lead">{h.sub}</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#contact" onClick={() => setSelectedService("other")}>
                {h.primary} <Arrow />
              </a>
              <a className="btn" href="#services">
                {h.secondary}
              </a>
            </div>
          </div>
          <div>
            <Figure name="hero" alt={c.imageAlt.hero} label="01 · Hero" ratio="4 / 5" priority />
          </div>
        </div>

        <dl className="facts">
          {h.facts.map((f) => (
            <div key={f.k}>
              <dt>{f.k}</dt>
              <dd>{f.v}</dd>
            </div>
          ))}
        </dl>
        <p className="hero-note">{h.note}</p>
      </div>
    </section>
  );
}

export function ServiceIndex() {
  const { c } = useSite();
  const x = c.index;
  return (
    <section className="section" id="services">
      <div className="wrap">
        <div className="index-head">
          <div>
            <p className="eyebrow reveal">{x.eyebrow}</p>
            <h2 className="display h-sub reveal">{x.title}</h2>
          </div>
          <p className="lead reveal">{x.lead}</p>
        </div>
        <ul className="index-list reveal">
          {x.items.map((it) => (
            <li key={it.n}>
              <a href={it.href}>
                <span className="n">{it.n}</span>
                <span className="t">{it.title}</span>
                <span className="d">{it.text}</span>
                <span className="a" aria-hidden="true">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function MetaAds() {
  const { c, setSelectedService } = useSite();
  const x = c.course;
  return (
    <section className="section" id="meta-ads">
      <div className="wrap">
        <div className="svc-head">
          <div>
            <p className="eyebrow reveal"><span>{x.eyebrow.split("Meta Ads")[0]}<span lang="en">Meta Ads</span>{x.eyebrow.split("Meta Ads")[1]}</span></p>
            <div className="reveal">
              <Title a={x.titleA} em={x.titleEm} />
            </div>
            <p className="lead reveal">{x.lead}</p>
          </div>
          <div className="reveal">
            <Figure name="course" alt={c.imageAlt.course} label="01 · Meta Ads" />
          </div>
        </div>

        <p className="list-title reveal">{x.pathsTitle}</p>
        <div className="paths reveal">
          {x.paths.map((p, i) => (
            <div className="path" key={p.title}>
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>

        <div className="split row-gap meta-details">
          <div className="reveal">
            <p className="list-title">{x.doTitle}</p>
            <ul className="check-list">
              {x.do.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
          <div className="price reveal">
            <div>
              <p className="list-title">{x.priceTitle}</p>
              <p className="price-figure">
                {x.priceMain}
                <span>{x.pricePlus}</span>
              </p>
            </div>
            <p>{x.priceText}</p>
            <p className="fit">{x.fit}</p>
            <div>
              <a className="btn btn-primary" href="#contact" onClick={() => setSelectedService("meta-ads")}>
                {x.cta} <Arrow />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AISystems() {
  const { c, setSelectedService } = useSite();
  const x = c.ai;
  return (
    <section className="section" id="ai-systems">
      <div className="wrap">
        <div className="svc-head">
          <div>
            <p className="eyebrow reveal"><span>{x.eyebrow.split("AI")[0]}<span lang="en">AI</span>{x.eyebrow.split("AI")[1]}</span></p>
            <div className="reveal">
              <Title a={x.titleA} em={x.titleEm} b={x.titleB} />
            </div>
            <p className="lead reveal">{x.lead}</p>
          </div>
          <div className="reveal">
            <Figure name="ai" alt={c.imageAlt.ai} label="02 · AI systems" />
          </div>
        </div>

        <div className="stats reveal">
          {x.stats.map((s) => (
            <div className="stat" key={s.label}>
              <span className="v">{s.value}</span>
              <span className="l">{s.label}</span>
            </div>
          ))}
        </div>
        <p className="guarantee reveal">{x.guarantee}</p>

        <div className="split row-gap">
          <div className="reveal">
            <p className="list-title">{x.examplesTitle}</p>
            <ul className="check-list">
              {x.examples.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <div style={{ marginTop: 32 }}>
              <a className="btn btn-primary" href="#contact" onClick={() => setSelectedService("ai-systems")}>
                {x.cta} <Arrow />
              </a>
            </div>
          </div>
          <div className="proof reveal">
            <p className="list-title">{x.proofTitle}</p>
            <p>{x.proof}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LocalSEO() {
  const { c, setSelectedService } = useSite();
  const x = c.seo;
  return (
    <section className="section seo" id="local-seo">
      <div className="wrap section-inner">
        <div>
          <p className="eyebrow reveal"><span lang="en">{x.eyebrow}</span></p>
          <div className="reveal">
            <Title a={x.titleA} em={x.titleEm} b={x.titleB} />
          </div>
          <p className="lead reveal" style={{ marginTop: 28 }}>
            {x.lead}
          </p>
          <div className="reveal" style={{ marginTop: 32 }}>
            <a className="btn btn-primary" href="#contact" onClick={() => setSelectedService("local-seo")}>{x.cta} <Arrow /></a>
          </div>
        </div>
        <ul className="check-list reveal">
          {x.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Process() {
  const { c } = useSite();
  const x = c.process;
  return (
    <section className="section" id="process">
      <div className="wrap process-layout">
        <div className="process-intro">
          <p className="eyebrow reveal">{x.eyebrow}</p>
          <h2 className="display h-sub reveal">{x.title}</h2>
          <p className="lead reveal">{x.description}</p>
          <div className="reveal process-figure">
            <Figure name="about" alt={c.imageAlt.about} label="Process" />
          </div>
        </div>
        <ol className="process-list reveal">
          {x.steps.map((s, i) => (
            <li key={s.title}>
              <span className="process-number">{String(i + 1).padStart(2, "0")}</span>
              <div><h3>{s.title}</h3><p>{s.text}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function FAQ() {
  const { c } = useSite();
  const x = c.faq;
  return (
    <section className="section" id="faq">
      <div className="wrap split">
        <div className="faq-side">
          <p className="eyebrow reveal">{x.eyebrow}</p>
          <h2 className="display h-section reveal">{x.title}</h2>
          <p className="faq-more reveal">
            {x.more}{" "}
            <a className="link-arrow" href="#contact">
              {x.moreCta} <Arrow />
            </a>
          </p>
        </div>
        <div className="faq reveal">
          {x.items.map((it) => (
            <details key={it.q}>
              <summary>
                {it.q}
                <span className="pm" aria-hidden="true">
                  +
                </span>
              </summary>
              <p>{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { c } = useSite();
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <a href="#top" className="brand">
          <img className="brand-logo" src="/brand/mark-dark.svg" alt="" width={30} height={30} />
          Victory Digital
        </a>
        <span>{c.footer.tagline}</span>
        <span>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> · © {new Date().getFullYear()} Victory Digital.{" "}
          {c.footer.rights}
        </span>
      </div>
    </footer>
  );
}
