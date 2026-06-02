/* global window, React, Button, Logo, Nav, Footer, navigate, scrollToId, ProjectArt, BrowserFrame, PhoneFrame, ChinoArt, ValleyArt, POWRArt, InstintoArt, CroissantArt, HelixArt, BottleSVG, PROJECTS, PROJECTS_BY_ID, COLOR_MAP */
const { useState, useEffect } = React;

// ─── PROJECT GALLERY ──────────────────────────────────────────────────────
// per-project "extra views" rendered as a 3-up gallery beneath the hero mockup.
// Each entry is a JSX node (small designed asset, not a real photo).

function ChinoGallery() {
  return (
    <>
      <GalleryCard color="#1F8A5B">
        {/* poster B variant */}
        <div style={{ width: "100%", height: "100%", padding: 24, color: "#F5EFE2", fontFamily: "var(--font-condensed)", textTransform: "uppercase", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ fontSize: 11, letterSpacing: "0.18em", opacity: 0.85 }}>POSTER · 02</div>
          <div style={{ fontSize: 56, lineHeight: 0.85, letterSpacing: "-0.04em", fontFamily: "var(--font-condensed)", textTransform: "lowercase" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}>tango</span><br/>noche
          </div>
          <div style={{ fontSize: 11, letterSpacing: "0.18em", opacity: 0.85 }}>BA · 22.06 · 21H</div>
        </div>
      </GalleryCard>
      <GalleryCard color="#0F0E0C">
        {/* ticket/badge */}
        <div style={{ width: "100%", height: "100%", padding: 24, color: "#F2CE3D", fontFamily: "var(--font-condensed)", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase" }}>
            <span>TICKET</span><span>#0042</span>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 18, letterSpacing: "0.16em", textTransform: "uppercase", opacity: 0.7 }}>ADMIT ONE</div>
            <div style={{ fontSize: 44, lineHeight: 0.9, letterSpacing: "-0.03em", textTransform: "lowercase", marginTop: 4, fontFamily: "var(--font-condensed)" }}>chino<br/>club</div>
          </div>
          <div style={{ textAlign: "center", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", borderTop: "1px dashed #F2CE3D", paddingTop: 12 }}>22.06.24 · DOORS 21:00</div>
        </div>
      </GalleryCard>
      <GalleryCard color="#C53D2E">
        {/* IG square */}
        <div style={{ width: "100%", height: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4, padding: 4, background: "#0F0E0C" }}>
          {[0,1,2,3].map(i => (
            <div key={i} style={{ aspectRatio: "1/1", background: i % 2 ? "#C53D2E" : "#0F0E0C", color: i % 2 ? "#F5EFE2" : "#C53D2E", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-condensed)", textTransform: "lowercase", fontSize: 24, lineHeight: 0.9, letterSpacing: "-0.03em" }}>
              {["chino", "club", "noche", "ba"][i]}
            </div>
          ))}
        </div>
      </GalleryCard>
    </>
  );
}

function ValleyGallery() {
  return (
    <>
      <GalleryCard color="#2c2620">
        <div style={{ width: "100%", height: "100%", padding: 24, color: "#EDE5D0", fontFamily: "var(--font-sans)", display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontFamily: "var(--font-condensed)", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "#C9A56A" }}>BUSINESS CARD</div>
          <div style={{ flex: 1, background: "#EDE5D0", color: "#2c2620", borderRadius: 6, padding: 16, display: "flex", flexDirection: "column", justifyContent: "space-between", aspectRatio: "1.7/1" }}>
            <div style={{ fontFamily: "var(--font-condensed)", fontSize: 22, textTransform: "uppercase", letterSpacing: "-0.01em", lineHeight: 0.95 }}>Valley<br/>Ranch</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 12 }}>Travis Henderson</div>
              <div style={{ fontSize: 10, color: "#6B6963" }}>Owner · Builder</div>
              <div style={{ fontSize: 10, color: "#6B6963", marginTop: 4 }}>(512) 555-0182</div>
            </div>
          </div>
        </div>
      </GalleryCard>
      <GalleryCard color="#C9A56A">
        {/* cattle brand mark */}
        <div style={{ width: "100%", height: "100%", padding: 24, color: "#2c2620", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
          <svg width="120" height="120" viewBox="0 0 100 100" fill="none" aria-hidden="true">
            <circle cx="50" cy="50" r="40" stroke="#2c2620" strokeWidth="4" fill="none"/>
            <path d="M30 60 L50 30 L70 60 M40 60 L40 75 M60 60 L60 75 M40 75 L60 75" stroke="#2c2620" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
            <text x="50" y="92" textAnchor="middle" fontFamily="var(--font-condensed)" fontSize="6" fill="#2c2620" letterSpacing="2">EST 2006</text>
          </svg>
          <div className="eyebrow" style={{ color: "#2c2620", opacity: 0.7 }}>BRAND MARK</div>
        </div>
      </GalleryCard>
      <GalleryCard color="#EDE5D0">
        {/* signage mockup */}
        <div style={{ width: "100%", height: "100%", padding: 24, color: "#2c2620", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div className="eyebrow" style={{ color: "#2c2620", opacity: 0.7 }}>JOB-SITE SIGN</div>
          <div style={{ background: "#2c2620", color: "#EDE5D0", padding: "20px 16px", borderRadius: 4 }}>
            <div style={{ fontFamily: "var(--font-condensed)", textTransform: "uppercase", fontSize: 20, letterSpacing: "-0.01em", lineHeight: 0.95 }}>
              Building<br/>here.
            </div>
            <div style={{ fontFamily: "var(--font-condensed)", fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "#C9A56A", marginTop: 10 }}>VALLEY RANCH</div>
            <div style={{ fontSize: 9, opacity: 0.6, marginTop: 2 }}>valleyranchbuilders.com</div>
          </div>
        </div>
      </GalleryCard>
    </>
  );
}

function PowrGallery() {
  return (
    <>
      <GalleryCard color="#F2CE3D">
        <div style={{ width: "100%", height: "100%", padding: 24, fontFamily: "var(--font-condensed)", color: "#0F0E0C", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div className="eyebrow">AD VARIANT 02 · 9:16</div>
          <div style={{ fontSize: 64, lineHeight: 0.85, textTransform: "uppercase", letterSpacing: "-0.04em" }}>−38%<br/>CPA</div>
          <div style={{ fontSize: 12, fontFamily: "var(--font-sans)", opacity: 0.7 }}>POWR · Week 3 results</div>
        </div>
      </GalleryCard>
      <GalleryCard color="#0F0E0C">
        {/* motion frame storyboard */}
        <div style={{ width: "100%", height: "100%", padding: 16, color: "#F2CE3D", display: "flex", flexDirection: "column", gap: 8 }}>
          <div className="eyebrow" style={{ color: "#F2CE3D" }}>STORYBOARD · 6S CUT</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 6, flex: 1 }}>
            {["0.0s","2.0s","4.0s","2.5s","4.5s","5.5s"].map((t, i) => (
              <div key={i} style={{ background: i % 2 ? "#F2CE3D" : "#0F0E0C", color: i % 2 ? "#0F0E0C" : "#F2CE3D", border: `1px solid #F2CE3D`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-condensed)", fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase" }}>{t}</div>
            ))}
          </div>
        </div>
      </GalleryCard>
      <GalleryCard color="#EFE7D2">
        {/* analytics chart */}
        <div style={{ width: "100%", height: "100%", padding: 24, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div className="eyebrow">CTR · 60 DAYS</div>
          <svg viewBox="0 0 200 100" style={{ width: "100%", height: 80 }} aria-hidden="true">
            <polyline points="0,80 20,75 40,70 60,55 80,50 100,30 120,28 140,15 160,12 180,8 200,5"
              fill="none" stroke="#0F0E0C" strokeWidth="2.5"/>
            <polyline points="0,80 20,75 40,70 60,55 80,50 100,30 120,28 140,15 160,12 180,8 200,5 200,100 0,100"
              fill="#F2CE3D" opacity="0.4" stroke="none"/>
            <circle cx="200" cy="5" r="3" fill="#0F0E0C"/>
          </svg>
          <div style={{ fontFamily: "var(--font-condensed)", fontSize: 28, letterSpacing: "-0.02em", textTransform: "uppercase" }}>6.4% CTR</div>
        </div>
      </GalleryCard>
    </>
  );
}

function InstintoGallery() {
  return (
    <>
      <GalleryCard color="#EFE7D2">
        <div style={{ width: "100%", height: "100%", padding: 16, display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
          <BottleSVG flavor="original"/>
          <BottleSVG flavor="verde"/>
          <BottleSVG flavor="negro"/>
        </div>
      </GalleryCard>
      <GalleryCard color="#0F0E0C">
        {/* heat scale */}
        <div style={{ width: "100%", height: "100%", padding: 24, color: "#F2CE3D", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div className="eyebrow" style={{ color: "#F2CE3D" }}>HEAT INDICATOR</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { name: "ROJO", dots: 3 },
              { name: "VERDE", dots: 2 },
              { name: "NEGRO", dots: 5 },
            ].map(s => (
              <div key={s.name} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontFamily: "var(--font-condensed)", fontSize: 14, letterSpacing: "0.16em", flex: 1 }}>{s.name}</span>
                <div style={{ display: "flex", gap: 4 }}>
                  {[0,1,2,3,4].map(i => (
                    <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: i < s.dots ? "#F2CE3D" : "transparent", border: "1px solid #F2CE3D" }}/>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 9, fontFamily: "var(--font-sans)", opacity: 0.5 }}>SMALL BATCH · MADE IN TX</div>
        </div>
      </GalleryCard>
      <GalleryCard color="#C53D2E">
        {/* type spec card */}
        <div style={{ width: "100%", height: "100%", padding: 24, color: "#F5EFE2", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <div className="eyebrow" style={{ color: "#F5EFE2", opacity: 0.7 }}>WORDMARK</div>
            <div style={{ fontFamily: "var(--font-condensed)", fontSize: 56, letterSpacing: "0.06em", lineHeight: 0.9, marginTop: 16 }}>INSTINTO</div>
            <div style={{ height: 2, background: "#F5EFE2", margin: "12px 0", width: "100%" }}/>
            <div style={{ fontSize: 11, fontFamily: "var(--font-sans)", opacity: 0.85, letterSpacing: "0.04em" }}>ANTON · 56PT · TRACKING +60</div>
          </div>
          <div style={{ fontSize: 9, opacity: 0.6 }}>SPECIMEN · 1/3</div>
        </div>
      </GalleryCard>
    </>
  );
}

function CroissantGallery() {
  return (
    <>
      <GalleryCard color="#EFE7D2">
        {/* calendar */}
        <div style={{ width: "100%", height: "100%", padding: 20, color: "#0F0E0C", display: "flex", flexDirection: "column" }}>
          <div className="eyebrow" style={{ marginBottom: 12 }}>EDITORIAL · WEEK 04</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 3, flex: 1 }}>
            {["M","T","W","T","F","S","S"].map(d => <div key={d} style={{ fontFamily: "var(--font-condensed)", fontSize: 9, letterSpacing: "0.14em", textAlign: "center", color: "#6B6963" }}>{d}</div>)}
            {[1,0,1,0,1,0,0].map((on, i) => (
              <div key={i} style={{ aspectRatio: "1/1", background: on ? "#0F0E0C" : "#fff", border: "1px solid #0F0E0C", borderRadius: 2 }}/>
            ))}
            {[0,1,0,1,1,0,0].map((on, i) => (
              <div key={i+10} style={{ aspectRatio: "1/1", background: on ? "#0F0E0C" : "#fff", border: "1px solid #0F0E0C", borderRadius: 2 }}/>
            ))}
            {[1,0,1,0,1,0,0].map((on, i) => (
              <div key={i+20} style={{ aspectRatio: "1/1", background: on ? "#0F0E0C" : "#fff", border: "1px solid #0F0E0C", borderRadius: 2 }}/>
            ))}
          </div>
          <div style={{ fontSize: 11, marginTop: 12, color: "#6B6963" }}>2–3 posts per week · 12 weeks</div>
        </div>
      </GalleryCard>
      <GalleryCard color="#3a2a1d">
        {/* IG story mock */}
        <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
          <div style={{ width: 110, aspectRatio: "9/16", background: "#d4a574", border: "2px solid #0F0E0C", boxShadow: "4px 4px 0 0 #0F0E0C", padding: 12, display: "flex", flexDirection: "column", justifyContent: "space-between", color: "#0F0E0C" }}>
            <div style={{ fontSize: 8, fontFamily: "var(--font-condensed)", letterSpacing: "0.14em" }}>STORY · 02</div>
            <div style={{ fontFamily: "var(--font-condensed)", fontSize: 18, lineHeight: 0.9, letterSpacing: "-0.02em", textTransform: "uppercase" }}>Open<br/>6 am.</div>
            <div style={{ width: "100%", height: 3, background: "#0F0E0C" }}/>
          </div>
        </div>
      </GalleryCard>
      <GalleryCard color="#0F0E0C">
        {/* engagement stat */}
        <div style={{ width: "100%", height: "100%", padding: 24, color: "#EDE5D0", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div className="eyebrow" style={{ color: "#EDE5D0", opacity: 0.7 }}>12-WEEK RESULT</div>
          <div>
            <div style={{ fontFamily: "var(--font-condensed)", fontSize: 64, letterSpacing: "-0.03em", lineHeight: 0.9 }}>+2,200</div>
            <div style={{ fontSize: 14, opacity: 0.8 }}>followers · 4.7% engagement</div>
          </div>
          <div style={{ fontSize: 11, opacity: 0.55, fontFamily: "var(--font-sans)" }}>Industry avg: 1.2%</div>
        </div>
      </GalleryCard>
    </>
  );
}

function HelixGallery() {
  return (
    <>
      <GalleryCard color="#1F3FD4">
        <div style={{ width: "100%", height: "100%", padding: 20, color: "#F5EFE2", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div className="eyebrow" style={{ color: "#F5EFE2", opacity: 0.7 }}>COMPONENT LIBRARY</div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["BUTTON", "INPUT", "CARD", "TAB", "BADGE", "TOAST", "MODAL"].map(c => (
              <span key={c} style={{ padding: "6px 12px", border: "1px solid #F5EFE2", borderRadius: 4, fontSize: 10, fontFamily: "var(--font-condensed)", letterSpacing: "0.14em" }}>{c}</span>
            ))}
          </div>
          <div style={{ fontFamily: "var(--font-condensed)", fontSize: 56, lineHeight: 0.9, letterSpacing: "-0.02em" }}>110+</div>
          <div style={{ fontSize: 12, opacity: 0.7 }}>Documented components shipped</div>
        </div>
      </GalleryCard>
      <GalleryCard color="#0F0E0C">
        {/* funnel */}
        <div style={{ width: "100%", height: "100%", padding: 24, color: "#F5EFE2", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div className="eyebrow" style={{ color: "#F5EFE2", opacity: 0.7 }}>ONBOARDING FUNNEL</div>
          {[
            { stage: "Sign up", v: 100, c: "#1F3FD4" },
            { stage: "Profile",  v: 86,  c: "#1F3FD4" },
            { stage: "Connect",  v: 72,  c: "#1F3FD4" },
            { stage: "Activate", v: 49,  c: "#F2CE3D" },
          ].map(s => (
            <div key={s.stage}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, marginBottom: 4, fontFamily: "var(--font-condensed)", letterSpacing: "0.16em", textTransform: "uppercase", opacity: 0.85 }}>
                <span>{s.stage}</span><span>{s.v}%</span>
              </div>
              <div style={{ height: 8, background: "rgba(245,239,226,0.15)", borderRadius: 999, overflow: "hidden" }}>
                <div style={{ width: `${s.v}%`, height: "100%", background: s.c }}/>
              </div>
            </div>
          ))}
        </div>
      </GalleryCard>
      <GalleryCard color="#F2CE3D">
        <div style={{ width: "100%", height: "100%", padding: 24, color: "#0F0E0C", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div className="eyebrow">RATING IMPACT</div>
          <div>
            <div style={{ fontFamily: "var(--font-condensed)", fontSize: 64, lineHeight: 0.9, letterSpacing: "-0.03em" }}>4.6★</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
              <span style={{ textDecoration: "line-through", color: "#6B6963", fontSize: 16, fontFamily: "var(--font-condensed)" }}>3.1★</span>
              <span style={{ background: "#0F0E0C", color: "#F2CE3D", padding: "3px 8px", fontSize: 10, fontFamily: "var(--font-condensed)", letterSpacing: "0.14em" }}>+1.5</span>
            </div>
          </div>
          <div style={{ fontSize: 11, fontFamily: "var(--font-sans)", opacity: 0.7 }}>App Store · 90 days post-launch</div>
        </div>
      </GalleryCard>
    </>
  );
}

function GalleryCard({ color, children }) {
  return (
    <div style={{
      aspectRatio: "4/5",
      background: color,
      border: "1.5px solid var(--wave-ink)",
      borderRadius: 12,
      boxShadow: "5px 5px 0 0 var(--wave-ink)",
      overflow: "hidden",
      position: "relative",
    }}>{children}</div>
  );
}

const GALLERY_MAP = {
  chino: ChinoGallery,
  valley: ValleyGallery,
  powr: PowrGallery,
  instinto: InstintoGallery,
  croissant: CroissantGallery,
  helix: HelixGallery,
};

// ─── CASE STUDY PAGE ───────────────────────────────────────────────────────

function CaseStudy({ id, onContactOpen }) {
  const study = PROJECTS_BY_ID[id];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [id]);

  if (!study) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "60vh", gap: 20, padding: 40, textAlign: "center" }}>
        <p className="eyebrow">404</p>
        <h1 className="display" style={{ fontSize: "clamp(40px, 8vw, 88px)" }}>Project not found.</h1>
        <Button onClick={() => navigate("#/")}>Back to home</Button>
      </div>
    );
  }

  const { bg, text, accent } = COLOR_MAP[study.color];
  const Gallery = GALLERY_MAP[study.mockup];
  const next = PROJECTS_BY_ID[study.nextId];

  return (
    <div id="main">
      {/* HERO */}
      <header style={{ background: bg, color: text, borderBottom: "1.5px solid var(--wave-ink)", position: "relative", overflow: "hidden" }}>
        <div className="frame" style={{ padding: "72px clamp(20px, 4vw, 64px) 64px", display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 48, alignItems: "center" }}>
          <div>
            <div style={{ display: "flex", gap: 12, marginBottom: 18, flexWrap: "wrap", alignItems: "center" }}>
              <span style={{ fontFamily: "var(--font-condensed)", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", opacity: 0.8 }}>WORK {study.index} — {study.label}</span>
              <span style={{ opacity: 0.4 }}>·</span>
              <span style={{ fontFamily: "var(--font-condensed)", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", opacity: 0.8 }}>{study.year}</span>
            </div>
            <h1 className="display" style={{ fontSize: "clamp(48px, 8vw, 120px)", maxWidth: "12ch" }}>{study.client}.</h1>
            <p style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "clamp(18px, 2.2vw, 28px)", lineHeight: 1.3, marginTop: 24, maxWidth: "32ch", letterSpacing: "-0.01em", opacity: 0.95, color: text }}>
              {study.subtitle}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 28 }}>
              {study.tags.map(t => <span key={t} style={{
                fontFamily: "var(--font-condensed)", fontSize: 11, letterSpacing: "0.16em",
                textTransform: "uppercase", padding: "5px 11px",
                border: `1.5px solid ${text}`, borderRadius: 999, color: text, opacity: 0.9,
              }}>{t}</span>)}
            </div>
          </div>
          {/* hero mockup */}
          <div className="cs-hero-art" style={{ aspectRatio: "1/1", minHeight: 360, background: "rgba(255,255,255,0.06)", borderRadius: 16, border: `1.5px solid ${text}`, boxShadow: `8px 8px 0 0 ${text}`, overflow: "hidden", position: "relative" }}>
            <ProjectArt project={study} size="lg"/>
          </div>
        </div>
        {/* huge ghost number */}
        <div aria-hidden="true" style={{
          position: "absolute", right: "-2%", bottom: "-12%",
          fontFamily: "var(--font-condensed)",
          fontSize: "clamp(160px, 28vw, 360px)",
          fontWeight: 400, lineHeight: 1, color: text,
          opacity: 0.06, userSelect: "none", pointerEvents: "none",
        }}>{study.index}</div>
      </header>

      {/* SCOPE STRIP */}
      <div style={{ borderBottom: "1.5px solid var(--wave-ink)", background: "var(--wave-cream-warm)", padding: "14px 0" }}>
        <div className="frame" style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <span className="eyebrow">SCOPE</span>
          <span style={{ fontSize: 14, color: "var(--fg-2)" }}>{study.scope}</span>
        </div>
      </div>

      {/* MAIN */}
      <main style={{ padding: "72px 0 88px" }}>
        <div className="frame">
          {/* Challenge / Approach */}
          <div className="cs-two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, marginBottom: 72 }}>
            <div>
              <p className="eyebrow">THE CHALLENGE</p>
              <p style={{ fontSize: 17, lineHeight: 1.7, color: "var(--fg-1)", margin: "16px 0 0" }}>{study.challenge}</p>
            </div>
            <div>
              <p className="eyebrow">OUR APPROACH</p>
              <p style={{ fontSize: 17, lineHeight: 1.7, color: "var(--fg-1)", margin: "16px 0 0" }}>{study.approach}</p>
            </div>
          </div>

          {/* The Work — gallery */}
          <div style={{ marginBottom: 72 }}>
            <p className="eyebrow" style={{ marginBottom: 20 }}>THE WORK</p>
            <div className="cs-gallery" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
              {Gallery && <Gallery/>}
            </div>
          </div>

          {/* Results */}
          <div style={{ marginBottom: 72 }}>
            <p className="eyebrow" style={{ marginBottom: 20 }}>RESULTS</p>
            <div className="cs-results" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
              {study.results.map((r, i) => (
                <div key={i} style={{
                  padding: "28px 24px",
                  background: i === 0 ? bg : "transparent",
                  color: i === 0 ? text : "var(--fg-1)",
                  border: "1.5px solid var(--wave-ink)",
                  borderRadius: 12,
                  boxShadow: "5px 5px 0 0 var(--wave-ink)",
                }}>
                  <div style={{ fontFamily: "var(--font-condensed)", fontSize: "clamp(36px, 5vw, 64px)", lineHeight: 0.9, letterSpacing: "-0.02em", marginBottom: 10 }}>{r.stat}</div>
                  <div style={{ fontSize: 14, lineHeight: 1.4, opacity: i === 0 ? 0.85 : 1 }}>{r.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Deliverables */}
          <div style={{ marginBottom: 72 }}>
            <p className="eyebrow" style={{ marginBottom: 20 }}>DELIVERABLES</p>
            <div className="cs-deliv" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "0 48px" }}>
              {study.deliverables.map((d, i) => (
                <div key={i} style={{ display: "flex", alignItems: "baseline", gap: 12, padding: "14px 0", borderBottom: "1px solid var(--border-soft)" }}>
                  <span style={{ fontFamily: "var(--font-condensed)", fontSize: 10, color: accent, letterSpacing: "0.1em", flexShrink: 0 }}>✺</span>
                  <span style={{ fontSize: 15, lineHeight: 1.5 }}>{d}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonial */}
          <div style={{
            background: bg, color: text,
            border: "1.5px solid var(--wave-ink)",
            borderRadius: 16,
            padding: "clamp(28px, 5vw, 52px)",
            boxShadow: "8px 8px 0 0 var(--wave-ink)",
            marginBottom: 72,
            position: "relative", overflow: "hidden",
          }}>
            <span aria-hidden="true" style={{ position: "absolute", left: -10, top: -60, fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 280, lineHeight: 1, color: text, opacity: 0.15 }}>"</span>
            <blockquote style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "clamp(22px, 2.8vw, 36px)", lineHeight: 1.3, letterSpacing: "-0.01em", margin: 0, position: "relative", color: text }}>
              "{study.testimonial.quote}"
            </blockquote>
            <cite style={{ display: "block", marginTop: 24, fontFamily: "var(--font-condensed)", textTransform: "uppercase", letterSpacing: "0.16em", fontSize: 12, opacity: 0.8, fontStyle: "normal" }}>
              {study.testimonial.name} · {study.testimonial.role}
            </cite>
          </div>

          {/* Next project + CTA */}
          <div className="cs-next" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24, padding: "32px 0", borderTop: "1.5px solid var(--wave-ink)", flexWrap: "wrap" }}>
            <div>
              <p className="eyebrow" style={{ marginBottom: 6 }}>NEXT PROJECT</p>
              <p style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "clamp(20px, 2.5vw, 30px)", margin: 0, color: "var(--wave-ink)" }}>{next?.client}</p>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Button variant="ghost" onClick={() => navigate("#/")}>← All work</Button>
              <Button variant="ink" onClick={() => navigate(`#/work/${study.nextId}`)}>Next →</Button>
            </div>
          </div>
        </div>
      </main>

      <style>{`
        @media (max-width: 980px) {
          header .frame { grid-template-columns: 1fr !important; }
          .cs-hero-art { min-height: 280px !important; max-width: 460px; }
        }
        @media (max-width: 720px) {
          .cs-two-col { grid-template-columns: 1fr !important; gap: 36px !important; }
          .cs-gallery, .cs-results { grid-template-columns: 1fr !important; }
          .cs-deliv { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

Object.assign(window, { CaseStudy });
