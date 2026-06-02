/* global window, React */
// ============================================================================
// HIGH-FIDELITY MOCKUPS
// Real designed content rendered in CSS+SVG (no external image dependencies).
// Each project has its own "art" component. Device frames (Browser, Phone)
// wrap them when a project's mockup type is a screen.
// ============================================================================

// ─── DEVICE FRAMES ──────────────────────────────────────────────────────────

function BrowserFrame({ url = "wavecreativehouse.com", children, aspectRatio = "16/10" }) {
  return (
    <div style={{
      border: "1.5px solid var(--wave-ink)",
      borderRadius: 14,
      overflow: "hidden",
      boxShadow: "6px 6px 0 0 var(--wave-ink)",
      background: "#1a1a1a",
    }}>
      {/* chrome */}
      <div style={{
        background: "#242424",
        padding: "10px 14px",
        display: "flex", alignItems: "center", gap: 12,
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}>
        <div style={{ display: "flex", gap: 6 }}>
          {["#FF5F57", "#FEBC2E", "#28C840"].map((c, i) => (
            <div key={i} style={{ width: 11, height: 11, borderRadius: "50%", background: c, border: "0.5px solid rgba(0,0,0,0.18)" }} />
          ))}
        </div>
        <div style={{
          flex: 1, background: "#1a1a1a", borderRadius: 6,
          padding: "4px 12px", fontSize: 11, color: "rgba(255,255,255,0.55)",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
          fontFamily: "var(--font-sans)",
        }}>
          <svg width="10" height="12" viewBox="0 0 10 12" fill="none" aria-hidden="true">
            <rect x="1" y="4" width="8" height="8" rx="1.5" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2"/>
            <path d="M3 4V3a2 2 0 014 0v1" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
          {url}
        </div>
      </div>
      {/* screen */}
      <div style={{ aspectRatio, overflow: "hidden", background: "#fff", position: "relative" }}>
        {children}
      </div>
    </div>
  );
}

function PhoneFrame({ children, scale = 1 }) {
  return (
    <div style={{
      width: 220 * scale, margin: "0 auto",
      background: "#1c1c1e",
      borderRadius: 38 * scale,
      padding: `${14*scale}px ${10*scale}px`,
      border: "2px solid #3a3a3c",
      boxShadow: "6px 6px 0 0 var(--wave-ink)",
    }}>
      <div style={{ width: 72*scale, height: 22*scale, background: "#000", borderRadius: 11*scale, margin: `0 auto ${10*scale}px` }} />
      <div style={{
        borderRadius: 22*scale, overflow: "hidden",
        aspectRatio: "9/19.5", background: "#000",
        position: "relative",
      }}>
        {children}
      </div>
      <div style={{ width: 56*scale, height: 4, background: "#48484a", borderRadius: 2, margin: `${10*scale}px auto 0` }} />
    </div>
  );
}

// ─── ASTERISK / SPARK GLYPH ─────────────────────────────────────────────────

function Spark({ size = 24, color = "var(--wave-ink)", strokeWidth = 2.5, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style} aria-hidden="true">
      <path d="M12 2v20M2 12h20M4.5 4.5l15 15M19.5 4.5l-15 15"
        stroke={color} strokeWidth={strokeWidth} strokeLinecap="round"/>
    </svg>
  );
}

// ─── MOCKUP 1: CHINO CLUB (poster on a metal clip / lanyard) ────────────────

function ChinoArt({ size = "lg" }) {
  // size: lg (hero), md (case-study), sm (card thumb)
  const scale = size === "lg" ? 1 : size === "md" ? 0.85 : 0.7;
  return (
    <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      {/* lanyard clip */}
      <svg width={36*scale} height={50*scale} viewBox="0 0 36 50" style={{ position: "absolute", top: 4, zIndex: 3 }} aria-hidden="true">
        <rect x="6" y="0" width="24" height="8" fill="#888" stroke="#222" strokeWidth="1.2"/>
        <rect x="2" y="6" width="32" height="14" rx="2" fill="#d0d0d0" stroke="#222" strokeWidth="1.2"/>
        <circle cx="18" cy="14" r="3" fill="#222"/>
        <rect x="16" y="18" width="4" height="22" fill="#666" stroke="#222" strokeWidth="1"/>
      </svg>
      {/* card */}
      <div style={{
        position: "relative", marginTop: 24*scale,
        width: 220*scale, height: 300*scale,
        background: "#C53D2E",
        border: "2px solid #0F0E0C",
        boxShadow: `${6*scale}px ${6*scale}px 0 0 #0F0E0C`,
        display: "flex", alignItems: "center", justifyContent: "center",
        overflow: "hidden",
        transform: "rotate(-3deg)",
      }}>
        {/* burst star */}
        <svg viewBox="0 0 200 280" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} aria-hidden="true">
          <polygon points="100,20 110,90 175,55 130,115 200,140 130,165 175,225 110,190 100,260 90,190 25,225 70,165 0,140 70,115 25,55 90,90" fill="#1F8A5B"/>
        </svg>
        {/* type */}
        <div style={{ position: "relative", textAlign: "center", color: "#F5EFE2", fontFamily: "var(--font-condensed)", textTransform: "lowercase", lineHeight: 0.82, letterSpacing: "-0.04em" }}>
          <div style={{ fontSize: 64*scale, transform: "rotate(-2deg)" }}>chino</div>
          <div style={{ fontSize: 64*scale, transform: "rotate(2deg)", marginTop: -8*scale }}>club</div>
        </div>
        {/* bottom band */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: `${6*scale}px ${10*scale}px`, background: "#0F0E0C", color: "#F2CE3D", fontFamily: "var(--font-condensed)", fontSize: 10*scale, letterSpacing: "0.16em", textTransform: "uppercase", display: "flex", justifyContent: "space-between" }}>
          <span>BA · 22.06</span>
          <span>21:00</span>
        </div>
      </div>
      {/* second card peeking */}
      <div style={{
        position: "absolute", right: "12%", top: "22%",
        width: 80*scale, height: 110*scale,
        background: "#1F3FD4",
        border: "1.5px solid #0F0E0C",
        boxShadow: `${4*scale}px ${4*scale}px 0 0 #0F0E0C`,
        transform: "rotate(10deg)",
        display: "flex", alignItems: "center", justifyContent: "center",
        color: "#F5EFE2", fontFamily: "var(--font-condensed)",
        fontSize: 13*scale, letterSpacing: "0.1em",
        textAlign: "center", lineHeight: 1,
      }}>
        BIENVENIDOS
      </div>
    </div>
  );
}

// ─── MOCKUP 2: VALLEY RANCH (browser frame with built website) ──────────────

function ValleyArt({ size = "lg" }) {
  return (
    <BrowserFrame url="valleyranchbuilders.com" aspectRatio="16/10">
      {/* Hero of their website */}
      <div style={{ width: "100%", height: "100%", background: "linear-gradient(180deg, #2c2620 0%, #1a1612 100%)", position: "relative", color: "#EDE5D0", padding: "12px 16px", display: "flex", flexDirection: "column" }}>
        {/* mini nav */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingBottom: 10, borderBottom: "1px solid rgba(237,229,208,0.18)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 14, height: 14, borderRadius: "50%", border: "1px solid #EDE5D0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 7, fontFamily: "var(--font-condensed)" }}>VR</div>
            <span style={{ fontFamily: "var(--font-condensed)", fontSize: 9, letterSpacing: "0.18em", textTransform: "uppercase" }}>Valley Ranch</span>
          </div>
          <div style={{ display: "flex", gap: 10, fontSize: 7, fontFamily: "var(--font-condensed)", letterSpacing: "0.16em", textTransform: "uppercase", opacity: 0.7 }}>
            <span>Homes</span><span>Process</span><span>About</span><span>Contact</span>
          </div>
        </div>
        {/* hero content */}
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 16, alignItems: "center", paddingTop: 12 }}>
          <div>
            <div style={{ fontFamily: "var(--font-condensed)", fontSize: 7, letterSpacing: "0.22em", color: "#C9A56A", textTransform: "uppercase", marginBottom: 6 }}>EST. 2006 · TX HILL COUNTRY</div>
            <div style={{ fontFamily: "var(--font-condensed)", fontSize: 28, lineHeight: 0.92, letterSpacing: "-0.02em", textTransform: "uppercase" }}>
              Homes built<br/>to outlast<br/><span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", textTransform: "lowercase", color: "#C9A56A" }}>everyone</span> who built them.
            </div>
            <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
              <div style={{ background: "#C9A56A", color: "#1a1612", padding: "5px 10px", borderRadius: 999, fontSize: 8, fontWeight: 700, fontFamily: "var(--font-sans)" }}>See homes →</div>
              <div style={{ border: "1px solid #EDE5D0", padding: "5px 10px", borderRadius: 999, fontSize: 8, fontFamily: "var(--font-sans)" }}>Our process</div>
            </div>
          </div>
          {/* photo placeholder = ranch silhouette */}
          <div style={{ aspectRatio: "5/4", border: "1.5px solid #C9A56A", borderRadius: 4, background: "linear-gradient(180deg, #d4a574 0%, #8e5b35 60%, #3d2b1f 100%)", position: "relative", overflow: "hidden" }}>
            {/* sky stars */}
            <div style={{ position: "absolute", top: 6, left: 8, width: 14, height: 14, borderRadius: "50%", background: "#f2e0a0", opacity: 0.85 }}/>
            {/* mountain silhouette */}
            <svg viewBox="0 0 100 80" preserveAspectRatio="none" style={{ position: "absolute", bottom: 0, width: "100%", height: "70%" }}>
              <polygon points="0,80 0,55 15,40 30,50 50,30 65,42 85,32 100,45 100,80" fill="#1a1612" opacity="0.7"/>
              {/* house */}
              <polygon points="40,68 50,55 60,68" fill="#0F0E0C"/>
              <rect x="42" y="65" width="16" height="10" fill="#0F0E0C"/>
              <rect x="48" y="69" width="3" height="4" fill="#C9A56A"/>
            </svg>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

// ─── MOCKUP 3: POWR (ad creative — black & yellow stat-driven) ──────────────

function POWRArt({ size = "lg" }) {
  return (
    <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, gap: 16 }}>
      {/* main square ad */}
      <div style={{
        position: "relative", width: "62%", aspectRatio: "1/1",
        background: "#F2CE3D",
        border: "2px solid #0F0E0C",
        boxShadow: "6px 6px 0 0 #0F0E0C",
        padding: "14px 16px", display: "flex", flexDirection: "column", justifyContent: "space-between",
        transform: "rotate(-2deg)",
      }}>
        <div>
          <div style={{ fontFamily: "var(--font-condensed)", fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: "#0F0E0C" }}>POWR / V3</div>
          <div style={{ fontFamily: "var(--font-condensed)", fontSize: 56, lineHeight: 0.85, letterSpacing: "-0.04em", textTransform: "uppercase", color: "#0F0E0C", marginTop: 8 }}>
            2.1×<br/>signups
          </div>
        </div>
        <div style={{ fontFamily: "var(--font-sans)", fontSize: 10, color: "#0F0E0C", lineHeight: 1.4, opacity: 0.8 }}>
          The fastest way to ship invoices, plan projects, get paid — in one window.
        </div>
        <div style={{ alignSelf: "flex-start", background: "#0F0E0C", color: "#F2CE3D", padding: "5px 10px", fontFamily: "var(--font-condensed)", fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase" }}>
          TRY POWR →
        </div>
      </div>
      {/* vertical story ad */}
      <div style={{
        position: "relative", width: "26%", aspectRatio: "9/16",
        background: "#0F0E0C",
        border: "1.5px solid #0F0E0C",
        boxShadow: "5px 5px 0 0 #F2CE3D",
        padding: "10px 8px", display: "flex", flexDirection: "column", justifyContent: "space-between",
        transform: "rotate(4deg)",
        color: "#F2CE3D",
      }}>
        <div style={{ fontFamily: "var(--font-condensed)", fontSize: 7, letterSpacing: "0.18em", textTransform: "uppercase", opacity: 0.7 }}>STORY · 9:16</div>
        <div style={{ fontFamily: "var(--font-condensed)", fontSize: 28, lineHeight: 0.85, letterSpacing: "-0.03em", textTransform: "uppercase" }}>
          −38%<br/>CPA
        </div>
        <div style={{ fontFamily: "var(--font-sans)", fontSize: 8, opacity: 0.6 }}>Tap to install</div>
      </div>
    </div>
  );
}

// ─── MOCKUP 4: INSTINTO (hot-sauce bottle on kraft, with label) ────────────

function InstintoArt({ size = "lg" }) {
  return (
    <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      {/* shadow surface */}
      <div style={{ position: "absolute", bottom: "18%", left: "10%", right: "10%", height: 14, background: "radial-gradient(ellipse at center, rgba(0,0,0,0.35) 0%, transparent 70%)" }}/>
      {/* bottle */}
      <BottleSVG flavor="original" main />
      {/* two more bottles peeking */}
      <div style={{ position: "absolute", left: "8%", bottom: "16%", transform: "rotate(-12deg) scale(0.78)", transformOrigin: "bottom center" }}>
        <BottleSVG flavor="verde" />
      </div>
      <div style={{ position: "absolute", right: "8%", bottom: "12%", transform: "rotate(10deg) scale(0.78)", transformOrigin: "bottom center" }}>
        <BottleSVG flavor="negro" />
      </div>
    </div>
  );
}

function BottleSVG({ flavor = "original", main = false }) {
  const palette = {
    original: { label: "#C53D2E", text: "#F5EFE2", heat: 3, name: "ROJO" },
    verde:    { label: "#1F8A5B", text: "#F5EFE2", heat: 2, name: "VERDE" },
    negro:    { label: "#0F0E0C", text: "#F2CE3D", heat: 5, name: "NEGRO" },
  }[flavor];
  return (
    <svg width={main ? 180 : 130} height={main ? 280 : 220} viewBox="0 0 100 160" aria-hidden="true">
      {/* cap */}
      <rect x="38" y="2" width="24" height="14" fill="#0F0E0C"/>
      <rect x="36" y="14" width="28" height="6" fill="#222"/>
      {/* neck */}
      <rect x="42" y="20" width="16" height="14" fill="#7a3520" stroke="#0F0E0C" strokeWidth="1.2"/>
      {/* body */}
      <path d="M30 36 Q30 30 38 30 L62 30 Q70 30 70 36 L72 154 Q72 158 68 158 L32 158 Q28 158 28 154 Z"
        fill="#a4471f" stroke="#0F0E0C" strokeWidth="1.5"/>
      {/* highlight */}
      <path d="M36 40 Q36 36 40 36 L42 36 L42 150 Q42 152 40 152 Q36 152 36 148 Z" fill="#c66640" opacity="0.6"/>
      {/* label */}
      <rect x="32" y="55" width="36" height="68" fill={palette.label} stroke="#0F0E0C" strokeWidth="1.2"/>
      {/* label content */}
      <text x="50" y="68" textAnchor="middle" fontFamily="var(--font-condensed)" fontSize="6" fill={palette.text} letterSpacing="1.5">INSTINTO</text>
      <line x1="36" y1="71" x2="64" y2="71" stroke={palette.text} strokeWidth="0.4" opacity="0.6"/>
      <text x="50" y="92" textAnchor="middle" fontFamily="var(--font-condensed)" fontSize="14" fill={palette.text} letterSpacing="0.5">{palette.name}</text>
      <text x="50" y="100" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="3.2" fill={palette.text} opacity="0.85">SALSA PICANTE · 5 FL OZ</text>
      {/* heat dots */}
      <g transform="translate(38,108)">
        {[0,1,2,3,4].map(i => (
          <circle key={i} cx={i*6} cy="0" r="1.6" fill={i < palette.heat ? palette.text : "transparent"} stroke={palette.text} strokeWidth="0.5"/>
        ))}
      </g>
      <text x="50" y="119" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="2.8" fill={palette.text} opacity="0.7">HOT · SMALL BATCH · TX</text>
    </svg>
  );
}

// ─── MOCKUP 5: CROISSANT (3x3 Instagram grid + phone in front) ─────────────

function CroissantArt({ size = "lg" }) {
  const TILES = [
    { bg: "#d4a574", glyph: "🥐", text: "MORNING\nLIGHT" },
    { bg: "#1a1612", glyph: null, text: "OPEN\n6 AM" },
    { bg: "#EFE7D2", glyph: "✺", text: "" },
    { bg: "#a87654", glyph: null, text: "BREW\nCO." },
    { bg: "#0F0E0C", glyph: null, text: "" },
    { bg: "#EDE5D0", glyph: null, text: "MENU\nSPRING" },
    { bg: "#C9A56A", glyph: null, text: "" },
    { bg: "#3a2a1d", glyph: null, text: "FRESH\nBAKE" },
    { bg: "#f4e4c4", glyph: "☕", text: "" },
  ];
  return (
    <div style={{ position: "relative", width: "100%", height: "100%", padding: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>
      {/* grid */}
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 4,
        width: "82%", maxWidth: 320, aspectRatio: "1/1",
        border: "2px solid #0F0E0C",
        boxShadow: "6px 6px 0 0 #0F0E0C",
        padding: 4, background: "#0F0E0C",
        transform: "rotate(-2deg)",
      }}>
        {TILES.map((t, i) => (
          <div key={i} style={{ background: t.bg, aspectRatio: "1/1", display: "flex", alignItems: "center", justifyContent: "center", color: t.bg === "#0F0E0C" || t.bg === "#1a1612" || t.bg === "#3a2a1d" || t.bg === "#a87654" ? "#EDE5D0" : "#0F0E0C", fontFamily: "var(--font-condensed)", textAlign: "center", fontSize: 11, lineHeight: 1, letterSpacing: "0.06em", whiteSpace: "pre-line", overflow: "hidden", position: "relative" }}>
            {t.glyph && <span style={{ fontSize: 28, opacity: 0.9 }}>{t.glyph}</span>}
            {!t.glyph && t.text}
          </div>
        ))}
      </div>
      {/* sticker */}
      <div style={{
        position: "absolute", top: "8%", right: "8%",
        background: "#F2CE3D",
        border: "1.5px solid #0F0E0C",
        boxShadow: "4px 4px 0 0 #0F0E0C",
        padding: "8px 12px",
        fontFamily: "var(--font-condensed)",
        fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase",
        transform: "rotate(8deg)",
      }}>
        +2,200 followers
      </div>
    </div>
  );
}

// ─── MOCKUP 6: HELIX (phone showing app dashboard) ─────────────────────────

function HelixArt({ size = "lg" }) {
  const scale = size === "lg" ? 1 : 0.85;
  return (
    <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", padding: 12, gap: 16 }}>
      {/* phone 1: dashboard */}
      <div style={{ transform: "rotate(-5deg)" }}>
        <PhoneFrame scale={scale}>
          <div style={{ position: "absolute", inset: 0, background: "#F5EFE2", color: "#0F0E0C", padding: "30px 14px 14px", fontFamily: "var(--font-sans)" }}>
            <div style={{ fontSize: 9, opacity: 0.5, fontFamily: "var(--font-condensed)", letterSpacing: "0.16em", textTransform: "uppercase" }}>OCT · WEEK 3</div>
            <div style={{ fontFamily: "var(--font-condensed)", fontSize: 24, letterSpacing: "-0.02em", textTransform: "uppercase", lineHeight: 0.95, marginTop: 2 }}>Good morning,<br/>Sam.</div>
            <div style={{ marginTop: 14, background: "#1F3FD4", color: "#F5EFE2", borderRadius: 10, padding: "12px 12px" }}>
              <div style={{ fontSize: 8, opacity: 0.75, fontFamily: "var(--font-condensed)", letterSpacing: "0.16em", textTransform: "uppercase" }}>OUTSTANDING</div>
              <div style={{ fontFamily: "var(--font-condensed)", fontSize: 28, letterSpacing: "-0.02em" }}>$12,480</div>
              <div style={{ fontSize: 8, opacity: 0.75 }}>4 invoices · 2 overdue</div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginTop: 8 }}>
              <Stat label="THIS MO" val="$4.2k" bg="#F2CE3D" fg="#0F0E0C"/>
              <Stat label="PENDING" val="3" bg="#EFE7D2" fg="#0F0E0C"/>
            </div>
            <div style={{ marginTop: 12, fontFamily: "var(--font-condensed)", fontSize: 8, letterSpacing: "0.16em", textTransform: "uppercase", opacity: 0.55 }}>RECENT</div>
            {[
              { c: "Acme Co", v: "$2,400", s: "Paid", sc: "#2F8F5B" },
              { c: "Nova Inc", v: "$1,800", s: "Due", sc: "#C53D2E" },
              { c: "Lumen", v: "$960", s: "Sent", sc: "#6B6963" },
            ].map((r,i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", padding: "8px 0", borderBottom: i < 2 ? "1px solid rgba(15,14,12,0.1)" : "none", fontSize: 10 }}>
                <div style={{ flex: 1, fontWeight: 600 }}>{r.c}</div>
                <div style={{ marginRight: 8, color: "var(--fg-3)" }}>{r.v}</div>
                <div style={{ fontSize: 7, padding: "2px 6px", borderRadius: 999, background: r.sc, color: "#fff", letterSpacing: "0.1em", fontFamily: "var(--font-condensed)", textTransform: "uppercase" }}>{r.s}</div>
              </div>
            ))}
          </div>
        </PhoneFrame>
      </div>
      {/* phone 2: new invoice */}
      <div style={{ transform: "rotate(6deg)", marginTop: 24 }}>
        <PhoneFrame scale={scale}>
          <div style={{ position: "absolute", inset: 0, background: "#0F0E0C", color: "#F5EFE2", padding: "30px 14px 14px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontFamily: "var(--font-condensed)", fontSize: 8, letterSpacing: "0.16em", textTransform: "uppercase", opacity: 0.6 }}>← NEW INVOICE</span>
              <span style={{ fontFamily: "var(--font-condensed)", fontSize: 8, letterSpacing: "0.16em", textTransform: "uppercase", color: "#F2CE3D" }}>SAVE</span>
            </div>
            <div style={{ fontFamily: "var(--font-condensed)", fontSize: 22, letterSpacing: "-0.02em", lineHeight: 1, marginTop: 14, textTransform: "uppercase" }}>Invoice<br/>#0042</div>
            <div style={{ marginTop: 16, padding: "10px", border: "1px solid rgba(245,239,226,0.18)", borderRadius: 8 }}>
              <div style={{ fontSize: 7, letterSpacing: "0.16em", textTransform: "uppercase", opacity: 0.55, fontFamily: "var(--font-condensed)" }}>CLIENT</div>
              <div style={{ fontSize: 11, marginTop: 2, fontWeight: 600 }}>Lumen Studios</div>
            </div>
            <div style={{ marginTop: 8, padding: "10px", border: "1px solid rgba(245,239,226,0.18)", borderRadius: 8 }}>
              <div style={{ fontSize: 7, letterSpacing: "0.16em", textTransform: "uppercase", opacity: 0.55, fontFamily: "var(--font-condensed)" }}>LINE ITEMS · 2</div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, marginTop: 4 }}>
                <span>Logo refresh</span><span>$1,800</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, marginTop: 2 }}>
                <span>Style guide</span><span>$1,200</span>
              </div>
            </div>
            <div style={{ marginTop: 12, fontFamily: "var(--font-condensed)", fontSize: 28, letterSpacing: "-0.02em", color: "#F2CE3D" }}>$3,000</div>
            <div style={{ marginTop: 12, background: "#F2CE3D", color: "#0F0E0C", textAlign: "center", padding: "10px 0", borderRadius: 999, fontFamily: "var(--font-condensed)", fontSize: 11, letterSpacing: "0.16em" }}>SEND INVOICE</div>
          </div>
        </PhoneFrame>
      </div>
    </div>
  );
}

function Stat({ label, val, bg, fg }) {
  return (
    <div style={{ background: bg, color: fg, borderRadius: 8, padding: "8px 10px" }}>
      <div style={{ fontFamily: "var(--font-condensed)", fontSize: 7, letterSpacing: "0.16em", textTransform: "uppercase", opacity: 0.65 }}>{label}</div>
      <div style={{ fontFamily: "var(--font-condensed)", fontSize: 18, letterSpacing: "-0.02em", lineHeight: 1, marginTop: 2 }}>{val}</div>
    </div>
  );
}

// ─── ART REGISTRY ───────────────────────────────────────────────────────────

const MOCKUP_REGISTRY = {
  chino:     ChinoArt,
  valley:    ValleyArt,
  powr:      POWRArt,
  instinto:  InstintoArt,
  croissant: CroissantArt,
  helix:     HelixArt,
};

// Wraps art with the project's brand color background
function ProjectArt({ project, size = "lg" }) {
  const Comp = MOCKUP_REGISTRY[project.mockup];
  const { bg } = COLOR_MAP[project.color];
  if (!Comp) {
    return <div style={{ width: "100%", height: "100%", background: bg }}/>;
  }
  return (
    <div style={{ width: "100%", height: "100%", background: bg, position: "relative" }}>
      <Comp size={size}/>
    </div>
  );
}

// ─── HERO CLUSTER: 3 floating mockups for the homepage hero ────────────────

function HeroCluster() {
  // miniature versions of three mockups, floating
  return (
    <div style={{ position: "relative", width: "100%", height: "100%", pointerEvents: "none" }} aria-hidden="true">
      {/* bottle (Instinto) — front-left */}
      <div style={{ position: "absolute", left: "0%", bottom: "0%", width: 180, height: 280, animation: "wv-floatA 6s ease-in-out infinite" }}>
        <BottleSVG flavor="original" main/>
      </div>
      {/* chino card — back-right */}
      <div style={{ position: "absolute", right: "5%", top: "8%", animation: "wv-floatB 7s ease-in-out infinite" }}>
        <MiniChinoCard/>
      </div>
      {/* phone (helix) — center back */}
      <div style={{ position: "absolute", left: "32%", top: "0%", animation: "wv-floatC 5.5s ease-in-out infinite" }}>
        <MiniPhoneCard/>
      </div>
      {/* sparks */}
      <Spark style={{ position: "absolute", left: "18%", top: "20%", animation: "wv-spin 8s linear infinite", transformOrigin: "center" }} size={26} color="#1F8A5B" strokeWidth={3}/>
      <Spark style={{ position: "absolute", right: "20%", bottom: "20%", animation: "wv-spin 12s linear infinite reverse" }} size={32} color="#E8624A" strokeWidth={3}/>
    </div>
  );
}

function MiniChinoCard() {
  return (
    <div style={{ position: "relative", width: 180, height: 230, transform: "rotate(-6deg)" }}>
      <div style={{
        width: "100%", height: "100%",
        background: "#C53D2E",
        border: "2px solid #0F0E0C",
        boxShadow: "6px 6px 0 0 #0F0E0C",
        display: "flex", alignItems: "center", justifyContent: "center",
        overflow: "hidden", position: "relative",
      }}>
        <svg viewBox="0 0 200 250" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} aria-hidden="true">
          <polygon points="100,20 110,90 175,55 130,115 200,140 130,165 175,225 110,190 100,260 90,190 25,225 70,165 0,140 70,115 25,55 90,90" fill="#1F8A5B"/>
        </svg>
        <div style={{ position: "relative", textAlign: "center", color: "#F5EFE2", fontFamily: "var(--font-condensed)", textTransform: "lowercase", lineHeight: 0.82, letterSpacing: "-0.04em" }}>
          <div style={{ fontSize: 54, transform: "rotate(-2deg)" }}>chino</div>
          <div style={{ fontSize: 54, transform: "rotate(2deg)", marginTop: -8 }}>club</div>
        </div>
      </div>
    </div>
  );
}

function MiniPhoneCard() {
  return (
    <div style={{ transform: "rotate(8deg)" }}>
      <PhoneFrame scale={0.65}>
        <div style={{ position: "absolute", inset: 0, background: "#1F3FD4", color: "#F5EFE2", padding: 14, fontFamily: "var(--font-condensed)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
          <svg width="56" height="56" viewBox="0 0 100 100" fill="none" aria-hidden="true">
            <circle cx="50" cy="50" r="36" stroke="#F5EFE2" strokeWidth="3" fill="none"/>
            <circle cx="50" cy="50" r="6" fill="#F5EFE2"/>
            <path d="M30 50 L50 50 M50 50 L60 35" stroke="#F2CE3D" strokeWidth="3" strokeLinecap="round"/>
          </svg>
          <div style={{ fontSize: 18, marginTop: 12, letterSpacing: "-0.02em", textTransform: "uppercase", lineHeight: 1 }}>9:41</div>
          <div style={{ fontSize: 10, opacity: 0.75, marginTop: 4, letterSpacing: "0.18em" }}>HELIX</div>
        </div>
      </PhoneFrame>
    </div>
  );
}

Object.assign(window, {
  BrowserFrame, PhoneFrame, Spark, ProjectArt,
  ChinoArt, ValleyArt, POWRArt, InstintoArt, CroissantArt, HelixArt,
  HeroCluster, BottleSVG,
});
