/* global window, React, Button, Logo, Nav, Footer, ContactModal, Marquee, navigate, scrollToId, ProjectArt, HeroCluster, Spark, PROJECTS, PROJECTS_BY_ID, COLOR_MAP, SERVICES, PROCESS, CLIENTS */
const { useState, useEffect, useRef } = React;

// ─── Reveal-on-scroll hook ──────────────────────────────────────────────────
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.classList.add("in");
        obs.disconnect();
      }
    }, { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

// Count-up stat
function StatCountUp({ target, suffix = "", label }) {
  const [n, setN] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      let start = 0;
      const dur = 1400;
      const tick = (ts) => {
        if (!start) start = ts;
        const p = Math.min((ts - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setN(Math.round(eased * target));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);
  return (
    <div ref={ref}>
      <div style={{ fontFamily: "var(--font-condensed)", fontSize: "clamp(44px, 6vw, 64px)", lineHeight: 1, color: "var(--wave-coral)" }}>{n}{suffix}</div>
      <div className="eyebrow" style={{ marginTop: 4 }}>{label}</div>
    </div>
  );
}

// ─── HOME PAGE ──────────────────────────────────────────────────────────────

function Home({ onContactOpen }) {
  return (
    <div id="main">
      <Hero onContactOpen={onContactOpen}/>
      <Marquee items={["Branding & Identity", "Websites", "Social & Content", "Advertising", "Video & Motion", "Print & Packaging"]}/>
      <ClientsBar/>
      <Work/>
      <About/>
      <Services/>
      <Process/>
      <Testimonial/>
      <CTABand onContactOpen={onContactOpen}/>
    </div>
  );
}

// ─── HERO ──────────────────────────────────────────────────────────────────

function Hero({ onContactOpen }) {
  return (
    <section style={{ padding: "72px 0 56px", position: "relative", overflow: "hidden" }}>
      <div className="frame" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.05fr) minmax(0, 0.95fr)", gap: 48, alignItems: "center" }}>
        <div className="hero-text">
          <p className="eyebrow">LAS VEGAS · DESIGN STUDIO · EST. 2020</p>
          <h1 className="display" style={{ fontSize: "clamp(56px, 10vw, 152px)", margin: "16px 0 0", maxWidth: "11ch" }}>
            Focus on your<br/>
            mission. Let&nbsp;me<br/>
            <span className="serif-it" style={{ color: "var(--wave-coral)" }}>handle</span> the visuals.
          </h1>
          <p style={{ fontSize: 18, lineHeight: 1.6, color: "var(--fg-2)", maxWidth: "50ch", marginTop: 28 }}>
            We're Isaac and Julian — two friends in Las Vegas building brands, websites, and campaigns for businesses that want their work to actually look like it. Five years in, twenty-plus brands shipped, one studio.
          </p>
          <div style={{ display: "flex", gap: 12, marginTop: 32, flexWrap: "wrap" }}>
            <Button variant="coral" size="lg" onClick={() => scrollToId("work")}>See the work</Button>
            <Button variant="ghost" size="lg" onClick={onContactOpen}>Start a project →</Button>
          </div>
        </div>

        <div className="hero-cluster" style={{ position: "relative", height: 460, minWidth: 0 }}>
          <HeroCluster/>
        </div>
      </div>

      <style>{`
        @media (max-width: 980px) {
          .hero-text { grid-column: 1 / -1; }
          section .hero-cluster { display: none; }
          section.hero { padding-bottom: 32px; }
        }
      `}</style>
    </section>
  );
}

// ─── CLIENTS BAR ───────────────────────────────────────────────────────────

function ClientsBar() {
  return (
    <div style={{ background: "var(--wave-cream-warm)", borderBottom: "1.5px solid var(--wave-ink)", padding: "20px 0" }}>
      <div className="frame" style={{ display: "flex", alignItems: "center", gap: 28, flexWrap: "wrap", justifyContent: "center" }}>
        <span className="eyebrow" style={{ marginRight: 12 }}>RECENT CLIENTS</span>
        {CLIENTS.map((c, i) => (
          <span key={i} style={{ fontFamily: "var(--font-condensed)", textTransform: "uppercase", fontSize: 18, letterSpacing: "-0.005em", color: "var(--fg-2)" }}>{c}</span>
        ))}
      </div>
    </div>
  );
}

// ─── WORK GRID ──────────────────────────────────────────────────────────────

function Work() {
  return (
    <section id="work" style={{ padding: "96px 0", borderTop: "0" }}>
      <div className="frame">
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 40, gap: 24, flexWrap: "wrap" }}>
          <div>
            <p className="eyebrow">SELECTED WORK · 2023–25</p>
            <h2 className="display" style={{ fontSize: "clamp(44px, 7vw, 96px)", marginTop: 12 }}>Recent work.</h2>
          </div>
          <p style={{ fontSize: 15, color: "var(--fg-2)", maxWidth: "32ch", margin: 0 }}>
            Six selected projects. Click any card to read how it came together.
          </p>
        </div>

        <div className="work-grid" style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 24 }}>
          {PROJECTS.map(p => <WorkCard key={p.id} project={p}/>)}
        </div>
      </div>
      <style>{`
        @media (max-width: 1024px) {
          .work-grid > article { grid-column: span 3 !important; }
          .work-grid > article.feature { grid-column: span 6 !important; }
        }
        @media (max-width: 720px) {
          .work-grid { grid-template-columns: 1fr !important; }
          .work-grid > article, .work-grid > article.feature { grid-column: span 1 !important; }
        }
      `}</style>
    </section>
  );
}

function WorkCard({ project }) {
  const [hover, setHover] = useState(false);
  const span = project.feature ? "span 6" : "span 3";
  const aspect = project.feature ? "16/8" : "4/3";
  const ref = useReveal();
  return (
    <article ref={ref} className={`reveal${project.feature ? " feature" : ""}`}
      tabIndex={0} role="link"
      aria-label={`View case study: ${project.client} — ${project.title}`}
      onClick={() => navigate(`#/work/${project.id}`)}
      onKeyDown={e => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), navigate(`#/work/${project.id}`))}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        gridColumn: span,
        background: "var(--wave-cream)",
        border: "1.5px solid var(--wave-ink)",
        borderRadius: 12, overflow: "hidden",
        boxShadow: hover ? "8px 8px 0 0 var(--wave-ink)" : "5px 5px 0 0 var(--wave-ink)",
        transform: hover ? "translate(-2px,-2px)" : "none",
        transition: "transform 220ms var(--ease-snap), box-shadow 220ms var(--ease-snap)",
        cursor: "pointer", display: "flex", flexDirection: "column",
      }}>
      <div style={{ aspectRatio: aspect, position: "relative", borderBottom: "1.5px solid var(--wave-ink)" }}>
        <ProjectArt project={project} size={project.feature ? "lg" : "md"}/>
        {/* hover overlay */}
        <div style={{ position: "absolute", inset: 0, background: "rgba(15,14,12,0.55)", display: "flex", alignItems: "center", justifyContent: "center", opacity: hover ? 1 : 0, transition: "opacity 240ms" }}>
          <span style={{ fontFamily: "var(--font-condensed)", textTransform: "uppercase", letterSpacing: "0.18em", fontSize: 13, color: "var(--wave-cream)", border: "1.5px solid var(--wave-cream)", padding: "10px 18px", borderRadius: 999 }}>View case study →</span>
        </div>
      </div>
      <div style={{ padding: "20px 24px 24px" }}>
        <p className="eyebrow" style={{ marginBottom: 8 }}>WORK {project.index} — {project.label}</p>
        <h3 className="serif-it" style={{ fontSize: project.feature ? 30 : 22, lineHeight: 1.15, margin: "0 0 12px", color: "var(--wave-ink)" }}>{project.title}</h3>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {project.tags.map(t => <span key={t} className="tag">{t}</span>)}
        </div>
      </div>
    </article>
  );
}

// ─── ABOUT ─────────────────────────────────────────────────────────────────

function About() {
  const founders = [
    {
      img: "assets/isaac.png",
      name: "Isaac Figueroa",
      role: "Co-founder · Art Director",
      blurb: "Isaac leads the design. Five years building visual systems for brands, cafes, music clubs, and campaigns — anything that needs to feel intentional from the inside out. If it's on the screen, he made it.",
      accent: "var(--wave-coral)",
      fg: "var(--wave-ink)",
    },
    {
      img: "assets/julian.png",
      name: "Julian Sanchez",
      role: "Co-founder · Operations",
      blurb: "Julian runs the operations side. He manages client relationships, timelines, and the systems that let us move fast without cutting corners. The reason projects actually ship on time.",
      accent: "var(--wave-cobalt)",
      fg: "var(--wave-cream)",
    },
  ];
  return (
    <section id="about" style={{ padding: "96px 0", borderTop: "1.5px solid var(--wave-ink)", background: "var(--wave-cream)" }}>
      <div className="frame">
        <div className="about-intro" style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 56, alignItems: "flex-start", marginBottom: 56 }}>
          <div>
            <p className="eyebrow">ABOUT THE STUDIO</p>
            <h2 className="display" style={{ fontSize: "clamp(40px, 6vw, 80px)", margin: "12px 0 0" }}>
              Hey, we're <span className="serif-it" style={{ color: "var(--wave-coral)" }}>Wave</span>.
            </h2>
          </div>
          <div>
            <p style={{ fontSize: 18, lineHeight: 1.65, color: "var(--fg-2)", maxWidth: "54ch", margin: 0 }}>
              Wave Creative Studio is a two-person operation run by best friends Isaac and Julian. You work directly with the people doing the work — no account managers, no handoffs, no quote-by-committee. Five years of building brands, websites, and campaigns for businesses that want their work to actually look like it.
            </p>
            <p style={{ fontSize: 18, lineHeight: 1.65, color: "var(--fg-2)", maxWidth: "54ch", marginTop: 16 }}>
              Our job is to make your work look as serious as you take it.
            </p>
            <div style={{ display: "flex", gap: 40, marginTop: 32, flexWrap: "wrap" }}>
              <StatCountUp target={5} suffix="+" label="YEARS DESIGNING"/>
              <StatCountUp target={40} suffix="+" label="BRANDS SHIPPED"/>
              <StatCountUp target={2} suffix="" label="FOUNDERS"/>
            </div>
          </div>
        </div>

        <div className="founders-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
          {founders.map(f => (
            <div key={f.name} style={{
              border: "1.5px solid var(--wave-ink)",
              borderRadius: 12, overflow: "hidden",
              boxShadow: "6px 6px 0 0 var(--wave-ink)",
              background: "var(--wave-cream)",
              display: "flex", flexDirection: "column",
            }}>
              <div style={{ aspectRatio: "4/5", background: f.accent, backgroundImage: `url('${f.img}')`, backgroundSize: "cover", backgroundPosition: "center top" }}/>
              <div style={{ padding: "24px 24px 28px", borderTop: "1.5px solid var(--wave-ink)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12, flexWrap: "wrap" }}>
                  <span style={{
                    fontFamily: "var(--font-condensed)", textTransform: "uppercase",
                    letterSpacing: "0.14em", fontSize: 11,
                    padding: "5px 11px", borderRadius: 999,
                    background: f.accent, color: f.fg,
                    border: "1.5px solid var(--wave-ink)",
                  }}>{f.role}</span>
                  <span className="eyebrow">LAS VEGAS, NV</span>
                </div>
                <h3 className="display" style={{ fontSize: "clamp(22px, 2.5vw, 30px)", margin: "0 0 10px", lineHeight: 1 }}>{f.name}</h3>
                <p style={{ fontSize: 15, lineHeight: 1.65, color: "var(--fg-2)", margin: 0 }}>{f.blurb}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 880px) {
          .about-intro { grid-template-columns: 1fr !important; gap: 28px !important; }
          .founders-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
        }
      `}</style>
    </section>
  );
}

// ─── SERVICES ──────────────────────────────────────────────────────────────

function Services() {
  return (
    <section id="services" style={{
      borderTop: "1.5px solid var(--wave-ink)",
      borderBottom: "1.5px solid var(--wave-ink)",
      padding: "80px 0",
      background: "repeating-conic-gradient(var(--wave-butter) 0deg 90deg, var(--wave-cream) 90deg 180deg)",
      backgroundSize: "56px 56px",
    }}>
      <div className="frame">
        <div style={{
          background: "var(--wave-white)",
          border: "1.5px solid var(--wave-ink)",
          borderRadius: 16,
          padding: "clamp(28px, 5vw, 56px)",
          boxShadow: "10px 10px 0 0 var(--wave-ink)",
        }}>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 24, flexWrap: "wrap", marginBottom: 36 }}>
            <div>
              <p className="eyebrow">SERVICES · WHAT I DO</p>
              <h2 className="display" style={{ fontSize: "clamp(40px, 5vw, 72px)", marginTop: 12 }}>Six things, done well.</h2>
            </div>
            <p style={{ fontSize: 16, color: "var(--fg-2)", maxWidth: "36ch", margin: 0 }}>
              Most projects mix two or three. Tell us what you need and we'll scope from there.
            </p>
          </div>
          <div className="services-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0 }}>
            {SERVICES.map((s, i) => (
              <div key={s.num} style={{
                padding: "24px",
                borderRight: (i+1) % 3 !== 0 ? "1px solid var(--border-soft)" : "none",
                borderBottom: i < 3 ? "1px solid var(--border-soft)" : "none",
              }}>
                <p className="eyebrow">{s.num}</p>
                <h3 style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 18, margin: "8px 0 6px" }}>{s.name}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.55, color: "var(--fg-2)", margin: 0 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 880px) { .services-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 560px) { .services-grid { grid-template-columns: 1fr !important; } .services-grid > div { border-right: none !important; } }
      `}</style>
    </section>
  );
}

// ─── PROCESS ───────────────────────────────────────────────────────────────

function Process() {
  return (
    <section id="process" style={{ padding: "96px 0", borderBottom: "1.5px solid var(--wave-ink)", background: "var(--wave-cream)" }}>
      <div className="frame">
        <p className="eyebrow">HOW IT WORKS</p>
        <h2 className="display" style={{ fontSize: "clamp(40px, 5vw, 72px)", marginTop: 12, marginBottom: 48 }}>The process.</h2>
        <div className="process-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
          {PROCESS.map((step, i) => (
            <div key={step.num} style={{ position: "relative" }}>
              <div style={{
                width: 56, height: 56, borderRadius: "50%",
                background: i === 0 ? "var(--wave-coral)" : "var(--wave-ink)",
                border: "1.5px solid var(--wave-ink)",
                display: "flex", alignItems: "center", justifyContent: "center",
                marginBottom: 20, color: "var(--wave-cream)",
                fontFamily: "var(--font-condensed)", fontSize: 14, letterSpacing: "0.1em",
              }}>{step.num}</div>
              <h3 className="display" style={{ fontSize: "clamp(22px, 2.4vw, 30px)", marginBottom: 10, lineHeight: 1 }}>{step.name}</h3>
              <p style={{ fontSize: 15, lineHeight: 1.65, color: "var(--fg-2)", margin: 0 }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 880px) { .process-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 560px) { .process-grid { grid-template-columns: 1fr !important; gap: 32px !important; } }
      `}</style>
    </section>
  );
}

// ─── TESTIMONIAL ───────────────────────────────────────────────────────────

function Testimonial() {
  return (
    <section style={{ padding: "96px 0" }}>
      <div className="frame">
        <div className="testimonial-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 56, alignItems: "center" }}>
          <div style={{ position: "relative" }}>
            <div style={{
              aspectRatio: "4/5",
              background: "var(--wave-coral)",
              border: "1.5px solid var(--wave-ink)",
              borderRadius: 12,
              boxShadow: "8px 8px 0 0 var(--wave-ink)",
              position: "relative", overflow: "hidden",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              {/* Big quote mark */}
              <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 320, lineHeight: 0.6, color: "var(--wave-cream)", marginTop: 60 }}>"</span>
            </div>
          </div>
          <div>
            <p className="eyebrow">A TESTIMONIAL</p>
            <blockquote style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "clamp(24px, 3.2vw, 42px)", lineHeight: 1.22, letterSpacing: "-0.015em", color: "var(--wave-ink)", margin: "16px 0 24px", fontWeight: 400 }}>
              "Isaac made us look like a brand we hadn't earned yet, then dared us to live up to it."
            </blockquote>
            <cite className="eyebrow" style={{ fontStyle: "normal" }}>CARLOS M. · FOUNDER · CHINO CLUB</cite>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 880px) { .testimonial-grid { grid-template-columns: 1fr !important; gap: 32px !important; } .testimonial-grid > div:first-child { max-width: 280px; } }
      `}</style>
    </section>
  );
}

// ─── CTA BAND ──────────────────────────────────────────────────────────────

function CTABand({ onContactOpen }) {
  return (
    <section style={{ background: "var(--wave-ink)", color: "var(--wave-cream)", padding: "104px 0", textAlign: "center", borderTop: "1.5px solid var(--wave-ink)" }}>
      <div className="frame">
        <h2 className="display" style={{ fontSize: "clamp(44px, 7vw, 120px)", maxWidth: "14ch", margin: "0 auto" }}>
          Got something <span className="serif-it" style={{ color: "var(--wave-butter)" }}>worth</span> making well?
        </h2>
        <p style={{ color: "var(--wave-cream)", opacity: 0.75, margin: "24px auto 0", maxWidth: "48ch", fontSize: 17, lineHeight: 1.6 }}>
          Drop us a sentence about it. We'll write back within a day — whether we're the right fit or not.
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", marginTop: 36 }}>
          <Button variant="invCoral" size="lg" onClick={onContactOpen}>Start a project →</Button>
          <Button variant="ghost" size="lg" as="a" href="mailto:hello@wavecreativehouse.com" style={{ color: "var(--wave-cream)", borderColor: "rgba(245,239,226,0.4)" }}>
            hello@wavecreativehouse.com
          </Button>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Home });
