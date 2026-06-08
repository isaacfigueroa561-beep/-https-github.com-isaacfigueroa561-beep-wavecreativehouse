/* global window, React */
const { useState, useEffect, useRef, useCallback, forwardRef } = React;

// ─── HASH ROUTER NAV HELPERS ────────────────────────────────────────────────
function navigate(hash) {
  if (window.location.hash === hash) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    window.location.hash = hash;
    window.scrollTo({ top: 0, behavior: "auto" });
  }
}

function scrollToId(id) {
  // if not on home, route there first then scroll
  if (window.location.hash && window.location.hash !== "#/" && window.location.hash !== "") {
    window.location.hash = "#/";
    // delay until route renders
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
    return;
  }
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

// ─── LOGO ───────────────────────────────────────────────────────────────────

function Logo({ dark = false, onClick, as = "button" }) {
  const inner = (
    <>
      <img src="assets/logo-mark.png" alt="" width="40" height="40" style={{ filter: dark ? "invert(1)" : "none", flexShrink: 0 }}/>
      <span style={{
        fontFamily: "var(--font-condensed)", fontWeight: 400,
        fontSize: 17, lineHeight: 0.92, letterSpacing: "-0.005em",
        textTransform: "uppercase", textAlign: "left",
        color: dark ? "var(--wave-cream)" : "var(--wave-ink)",
        whiteSpace: "nowrap",
      }}>
        Wave<br/>Creative<br/>Studio
      </span>
    </>
  );
  const style = { display: "inline-flex", alignItems: "center", gap: 12, background: "none", border: "none", padding: 0, cursor: onClick ? "pointer" : "default" };
  if (as === "span" || !onClick) {
    return <span aria-label="Wave Creative Studio" style={style}>{inner}</span>;
  }
  return (
    <button onClick={onClick} aria-label="Wave Creative Studio — home" style={style}>{inner}</button>
  );
}

// ─── BUTTON ────────────────────────────────────────────────────────────────

function Button({ children, variant = "ink", size = "md", onClick, as = "button", href, ...rest }) {
  const styles = {
    ink:    { background: "var(--wave-ink)",   color: "var(--wave-cream)", border: "1.5px solid var(--wave-ink)", shadow: "var(--wave-ink)" },
    coral:  { background: "var(--wave-coral)", color: "var(--wave-ink)",   border: "1.5px solid var(--wave-ink)", shadow: "var(--wave-ink)" },
    butter: { background: "var(--wave-butter)",color: "var(--wave-ink)",   border: "1.5px solid var(--wave-ink)", shadow: "var(--wave-ink)" },
    ghost:  { background: "transparent",       color: "var(--wave-ink)",   border: "1.5px solid var(--wave-ink)", shadow: "transparent" },
    invCoral: { background: "var(--wave-coral)", color: "var(--wave-ink)", border: "1.5px solid var(--wave-cream)", shadow: "var(--wave-cream)" },
  }[variant];
  const sz = size === "lg" ? { padding: "14px 28px", fontSize: 15 } : size === "sm" ? { padding: "8px 16px", fontSize: 13 } : { padding: "12px 24px", fontSize: 14 };

  const baseStyle = {
    fontFamily: "var(--font-sans)", fontWeight: 700,
    borderRadius: 999, border: styles.border,
    background: styles.background, color: styles.color,
    boxShadow: styles.shadow === "transparent" ? "none" : `4px 4px 0 0 ${styles.shadow}`,
    transition: "transform 140ms var(--ease-snap), box-shadow 140ms var(--ease-snap)",
    display: "inline-flex", alignItems: "center", gap: 8, textDecoration: "none",
    whiteSpace: "nowrap", lineHeight: 1.2,
    ...sz,
  };

  const handleEnter = e => {
    e.currentTarget.style.transform = "translate(-1px,-1px)";
    if (styles.shadow !== "transparent") e.currentTarget.style.boxShadow = `6px 6px 0 0 ${styles.shadow}`;
  };
  const handleLeave = e => {
    e.currentTarget.style.transform = "";
    e.currentTarget.style.boxShadow = styles.shadow === "transparent" ? "none" : `4px 4px 0 0 ${styles.shadow}`;
  };
  const handleDown = e => {
    e.currentTarget.style.transform = "translate(3px,3px)";
    if (styles.shadow !== "transparent") e.currentTarget.style.boxShadow = `0 0 0 0 ${styles.shadow}`;
  };

  if (as === "a") {
    return (
      <a href={href} onMouseEnter={handleEnter} onMouseLeave={handleLeave} onMouseDown={handleDown} onMouseUp={handleEnter} style={baseStyle} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button onClick={onClick} onMouseEnter={handleEnter} onMouseLeave={handleLeave} onMouseDown={handleDown} onMouseUp={handleEnter} style={baseStyle} {...rest}>
      {children}
    </button>
  );
}

// ─── NAV ───────────────────────────────────────────────────────────────────

function Nav({ onContactOpen, dark = false }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const NAV = [
    { label: "Work",     onClick: () => scrollToId("work") },
    { label: "Services", onClick: () => scrollToId("services") },
    { label: "About",    onClick: () => scrollToId("about") },
    { label: "Contact",  onClick: onContactOpen },
  ];

  return (
    <>
      <nav aria-label="Main navigation" style={{
        position: "sticky", top: 0, zIndex: 50,
        background: scrolled ? "rgba(245,239,226,0.92)" : "var(--wave-cream)",
        backdropFilter: scrolled ? "blur(8px)" : "none",
        borderBottom: "1.5px solid var(--wave-ink)",
        transition: "background 220ms",
      }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "14px clamp(20px, 4vw, 64px)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          <Logo onClick={() => navigate("#/")}/>
          <div className="nav-desktop" style={{ display: "flex", alignItems: "center", gap: 36 }}>
            {NAV.map(item => (
              <button key={item.label} onClick={item.onClick} style={{
                fontFamily: "var(--font-condensed)", textTransform: "uppercase",
                letterSpacing: "0.14em", fontSize: 13, color: "var(--wave-ink)",
                background: "none", border: "none", padding: "4px 0",
                transition: "color 140ms",
              }}
                onMouseEnter={e => e.currentTarget.style.color = "var(--wave-coral)"}
                onMouseLeave={e => e.currentTarget.style.color = "var(--wave-ink)"}>
                {item.label}
              </button>
            ))}
            <Button onClick={onContactOpen}>Start a project</Button>
          </div>
          <button className="nav-mobile-toggle" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(v => !v)}
            style={{ background: "none", border: "none", fontSize: 22, color: "var(--wave-ink)", padding: 4, display: "none" }}>
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 200,
          background: "var(--wave-ink)", color: "var(--wave-cream)",
          display: "flex", flexDirection: "column",
          padding: "20px 24px 40px",
          animation: "wv-fadeIn 220ms forwards",
        }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 48 }}>
            <Logo dark/>
            <button aria-label="Close menu" onClick={() => setMobileOpen(false)}
              style={{ background: "none", border: "none", color: "var(--wave-cream)", fontSize: 26, padding: 4 }}>✕</button>
          </div>
          <nav style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            {NAV.map((item, i) => (
              <button key={item.label} onClick={() => { item.onClick(); setMobileOpen(false); }}
                style={{
                  fontFamily: "var(--font-condensed)", textTransform: "uppercase",
                  fontSize: "clamp(40px, 11vw, 64px)", letterSpacing: "-0.01em",
                  color: "var(--wave-cream)", background: "none", border: "none",
                  textAlign: "left", padding: "10px 0",
                  borderBottom: i < NAV.length - 1 ? "1px solid rgba(245,239,226,0.1)" : "none",
                }}>
                {item.label}
              </button>
            ))}
          </nav>
          <Button variant="coral" size="lg" onClick={() => { onContactOpen(); setMobileOpen(false); }}>Start a project →</Button>
        </div>
      )}

      <style>{`
        @media (max-width: 880px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-toggle { display: block !important; }
        }
      `}</style>
    </>
  );
}

// ─── FOOTER ────────────────────────────────────────────────────────────────

function Footer({ onContactOpen }) {
  const year = new Date().getFullYear();
  return (
    <footer style={{ padding: "56px 0 32px", background: "var(--wave-cream-warm)", borderTop: "1.5px solid var(--wave-ink)", color: "var(--wave-ink)" }}>
      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 clamp(20px, 4vw, 64px)" }}>
        <div className="footer-cols" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 40, flexWrap: "wrap" }}>
          <Logo onClick={() => navigate("#/")}/>
          <div style={{ display: "flex", gap: 48, flexWrap: "wrap" }}>
            <FooterCol title="Studio" items={[
              ["Work", () => scrollToId("work")],
              ["Services", () => scrollToId("services")],
              ["About", () => scrollToId("about")],
              ["Process", () => scrollToId("process")],
              ["Contact", onContactOpen],
            ]}/>
            <FooterCol title="Contact" items={[
              ["hello@wavecreativehouse.com", "mailto:hello@wavecreativehouse.com", "link"],
              ["Las Vegas, NV", null],
              ["Available worldwide", null],
            ]}/>
            <FooterCol title="Elsewhere" items={[
              ["@wavecrtvhouse", "https://instagram.com/wavecrtvhouse", "link"],
              ["isaacfigueroa.com", "https://isaacfigueroa.com", "link"],
              ["LinkedIn", "https://linkedin.com", "link"],
            ]}/>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 48, paddingTop: 20, borderTop: "1px solid var(--border-soft)", fontSize: 12, color: "var(--fg-3)", flexWrap: "wrap", gap: 8 }}>
          <span>© {year} Wave Creative Studio — Isaac &amp; Julian</span>
          <span>Designed in Las Vegas</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }) {
  return (
    <div>
      <h4 style={{ fontFamily: "var(--font-condensed)", textTransform: "uppercase", letterSpacing: "0.16em", fontSize: 11, margin: "0 0 12px", color: "var(--fg-3)" }}>{title}</h4>
      {items.map((it, i) => {
        const [label, target, type] = it.length === 3 ? it : [it[0], it[1], typeof it[1] === "function" ? "btn" : null];
        if (!target) {
          return <span key={i} style={{ display: "block", fontSize: 14, padding: "4px 0", color: "var(--fg-3)" }}>{label}</span>;
        }
        if (type === "btn" || typeof target === "function") {
          return (
            <button key={i} onClick={target} style={{ display: "block", fontSize: 14, padding: "4px 0", background: "none", border: "none", color: "var(--wave-ink)", textAlign: "left", cursor: "pointer", transition: "color 140ms" }}
              onMouseEnter={e => e.currentTarget.style.color = "var(--wave-coral)"}
              onMouseLeave={e => e.currentTarget.style.color = "var(--wave-ink)"}>
              {label}
            </button>
          );
        }
        return (
          <a key={i} href={target} target={target.startsWith("http") ? "_blank" : undefined} rel={target.startsWith("http") ? "noopener noreferrer" : undefined}
            style={{ display: "block", fontSize: 14, padding: "4px 0", color: "var(--wave-ink)", transition: "color 140ms" }}
            onMouseEnter={e => e.currentTarget.style.color = "var(--wave-coral)"}
            onMouseLeave={e => e.currentTarget.style.color = "var(--wave-ink)"}>
            {label}
          </a>
        );
      })}
    </div>
  );
}

// ─── CONTACT MODAL ─────────────────────────────────────────────────────────

const PROJECT_TYPES = [
  "Branding & Identity", "Website Design", "Social & Content",
  "Print & Packaging", "Advertising", "Video & Motion", "Something else",
];
const BUDGETS = ["< $2,500", "$2,500–$7,500", "$7,500–$20k", "$20k+", "Not sure yet"];

function ContactModal({ open, onClose }) {
  const [tab, setTab] = useState("message");
  const [form, setForm] = useState({ name: "", email: "", company: "", projectTypes: [], budget: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const nameRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setSubmitted(false); setSubmitting(false); setTab("message");
    setForm({ name: "", email: "", company: "", projectTypes: [], budget: "", message: "" });
    setErrors({});
    const t = setTimeout(() => nameRef.current?.focus(), 80);
    return () => clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = e => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const toggleType = useCallback(type => {
    setForm(f => ({ ...f, projectTypes: f.projectTypes.includes(type) ? f.projectTypes.filter(t => t !== type) : [...f.projectTypes, type] }));
  }, []);

  const handleSubmit = e => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = "Name required";
    if (!form.email.trim()) errs.email = "Email required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Enter a valid email";
    if (!form.message.trim()) errs.message = "Tell us about your project";
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitting(true);
    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        access_key: "f9cc7955-7942-48e2-a3c9-ed068cc95923",
        name: form.name,
        email: form.email,
        company: form.company,
        project_types: form.projectTypes.join(", "),
        budget: form.budget,
        message: form.message,
        subject: `New project inquiry from ${form.name}`,
      }),
    })
      .then(r => r.json())
      .then(data => {
        setSubmitting(false);
        if (data.success) setSubmitted(true);
        else setErrors({ message: "Something went wrong. Please try again." });
      })
      .catch(() => {
        setSubmitting(false);
        setErrors({ message: "Something went wrong. Please try again." });
      });
  };

  if (!open) return null;

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="modal-heading" style={{ position: "fixed", inset: 0, zIndex: 1000, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
      <div aria-hidden="true" onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(15,14,12,0.78)", animation: "wv-fadeIn 220ms ease forwards" }}/>
      <div style={{
        position: "relative", width: "100%", maxWidth: 800,
        background: "var(--wave-cream)",
        border: "1.5px solid var(--wave-ink)",
        borderRadius: "20px 20px 0 0",
        boxShadow: "0 -10px 48px rgba(15,14,12,0.2)",
        padding: "36px clamp(20px, 5vw, 52px) 56px",
        maxHeight: "92dvh", overflowY: "auto",
        animation: "wv-slideUp 320ms var(--ease-snap) forwards",
      }}>
        {submitted ? <SuccessState onClose={onClose}/> : (
          <>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, marginBottom: 20 }}>
              <div>
                <p className="eyebrow" style={{ margin: "0 0 8px" }}>START A PROJECT</p>
                <h2 id="modal-heading" className="display" style={{ fontSize: "clamp(28px, 5vw, 44px)" }}>
                  Let's make something{" "}
                  <span className="serif-it" style={{ color: "var(--wave-coral)" }}>worth</span> it.
                </h2>
              </div>
              <button type="button" aria-label="Close" onClick={onClose}
                style={{ flexShrink: 0, width: 40, height: 40, borderRadius: "50%", border: "1.5px solid var(--wave-ink)", background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>
                ✕
              </button>
            </div>

            <div role="tablist" style={{ display: "inline-flex", gap: 4, padding: 4, background: "var(--wave-cream-warm)", border: "1.5px solid var(--wave-ink)", borderRadius: 999, marginBottom: 28 }}>
              {[{ id: "message", label: "Send a message" }, { id: "call", label: "Book a call" }].map(t => (
                <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
                  style={{
                    fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13,
                    padding: "8px 18px", borderRadius: 999, border: "none",
                    background: tab === t.id ? "var(--wave-ink)" : "transparent",
                    color: tab === t.id ? "var(--wave-cream)" : "var(--fg-2)",
                    whiteSpace: "nowrap", transition: "all 160ms",
                  }}>
                  {t.label}
                </button>
              ))}
            </div>

            {tab === "message" ? (
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-cols" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
                  <InputField ref={nameRef} id="name" label="Your name" required value={form.name} error={errors.name}
                    onChange={v => { setForm(f => ({...f, name: v})); setErrors(e => ({...e, name: undefined})); }}/>
                  <InputField id="email" label="Email" type="email" required value={form.email} error={errors.email}
                    onChange={v => { setForm(f => ({...f, email: v})); setErrors(e => ({...e, email: undefined})); }}/>
                </div>
                <div style={{ marginBottom: 20 }}>
                  <InputField id="company" label="Company / project (optional)" value={form.company}
                    onChange={v => setForm(f => ({...f, company: v}))}/>
                </div>
                <fieldset style={{ border: "none", padding: 0, margin: "0 0 20px" }}>
                  <legend className="eyebrow" style={{ marginBottom: 10 }}>What do you need? (pick any)</legend>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {PROJECT_TYPES.map(type => {
                      const on = form.projectTypes.includes(type);
                      return (
                        <button key={type} type="button" role="checkbox" aria-checked={on} onClick={() => toggleType(type)}
                          style={{
                            fontSize: 13, padding: "8px 14px", borderRadius: 999,
                            fontFamily: "var(--font-sans)", fontWeight: on ? 700 : 400,
                            border: `1.5px solid ${on ? "var(--wave-coral)" : "var(--wave-ink)"}`,
                            background: on ? "var(--wave-coral)" : "transparent",
                            color: on ? "var(--wave-ink)" : "var(--fg-1)",
                            transition: "all 160ms",
                          }}>
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
                <fieldset style={{ border: "none", padding: 0, margin: "0 0 20px" }}>
                  <legend className="eyebrow" style={{ marginBottom: 10 }}>Rough budget</legend>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {BUDGETS.map(b => {
                      const on = form.budget === b;
                      return (
                        <button key={b} type="button" role="radio" aria-checked={on} onClick={() => setForm(f => ({...f, budget: b}))}
                          style={{
                            fontSize: 13, padding: "8px 14px", borderRadius: 999,
                            fontFamily: "var(--font-sans)", fontWeight: on ? 700 : 400,
                            border: `1.5px solid ${on ? "var(--wave-cobalt)" : "var(--wave-ink)"}`,
                            background: on ? "var(--wave-cobalt)" : "transparent",
                            color: on ? "var(--wave-cream)" : "var(--fg-1)",
                            transition: "all 160ms",
                          }}>
                          {b}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
                <div style={{ marginBottom: 24 }}>
                  <label htmlFor="message" className="eyebrow" style={{ display: "block", marginBottom: 8 }}>
                    Tell us about it <span style={{ color: "var(--wave-coral)" }}>*</span>
                  </label>
                  <textarea id="message" rows={4}
                    value={form.message}
                    onChange={e => { setForm(f => ({...f, message: e.target.value})); setErrors(err => ({...err, message: undefined})); }}
                    placeholder="A sentence or two is plenty. What's the project, what do you need, any timeline?"
                    style={{
                      width: "100%", padding: "12px 14px",
                      fontSize: 15, lineHeight: 1.55,
                      fontFamily: "var(--font-sans)", color: "var(--fg-1)",
                      background: "var(--wave-cream-warm)",
                      border: `1.5px solid ${errors.message ? "var(--wave-coral)" : "var(--wave-ink)"}`,
                      borderRadius: 12, resize: "vertical", outline: "none",
                    }}/>
                  {errors.message && <p style={{ color: "var(--wave-coral)", fontSize: 12, marginTop: 5, fontFamily: "var(--font-condensed)", letterSpacing: "0.12em", textTransform: "uppercase" }}>{errors.message}</p>}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
                  <Button variant="ink" size="lg" disabled={submitting}>
                    {submitting ? "Sending…" : "Send it →"}
                  </Button>
                  <p style={{ fontSize: 13, color: "var(--fg-3)", margin: 0 }}>We reply within one business day.</p>
                </div>
              </form>
            ) : (
              <BookCallPanel/>
            )}
          </>
        )}
      </div>
      <style>{`
        @media (max-width: 600px) {
          .form-cols { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

const InputField = forwardRef(({ id, label, type = "text", required, value, error, onChange }, ref) => (
  <div>
    <label htmlFor={id} className="eyebrow" style={{ display: "block", marginBottom: 8 }}>
      {label}{required && <span style={{ color: "var(--wave-coral)", marginLeft: 3 }}>*</span>}
    </label>
    <input ref={ref} id={id} type={type} value={value} onChange={e => onChange(e.target.value)}
      style={{
        width: "100%", padding: "11px 14px", fontSize: 15, fontFamily: "var(--font-sans)",
        color: "var(--fg-1)", background: "var(--wave-cream-warm)",
        border: `1.5px solid ${error ? "var(--wave-coral)" : "var(--wave-ink)"}`,
        borderRadius: 10, outline: "none", boxSizing: "border-box",
      }}/>
    {error && <p style={{ color: "var(--wave-coral)", fontSize: 12, marginTop: 5, fontFamily: "var(--font-condensed)", letterSpacing: "0.12em", textTransform: "uppercase" }}>{error}</p>}
  </div>
));

function BookCallPanel() {
  const SLOTS = [
    { day: "Mon", times: ["9:00 AM", "11:00 AM", "2:00 PM"] },
    { day: "Tue", times: ["10:00 AM", "3:00 PM"] },
    { day: "Wed", times: ["9:00 AM", "1:00 PM", "4:00 PM"] },
    { day: "Thu", times: ["11:00 AM", "2:00 PM"] },
    { day: "Fri", times: ["9:00 AM", "10:00 AM"] },
  ];
  const [selected, setSelected] = useState(null);
  return (
    <div>
      <div style={{ display: "flex", gap: 24, alignItems: "flex-start", marginBottom: 28, flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 220 }}>
          <p style={{ fontSize: 17, lineHeight: 1.6, margin: "0 0 12px" }}>
            A <strong>20-minute intro call</strong> — no pitch, no pressure. We'll figure out if there's a fit and what working together would look like.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {[ "20 min · Google Meet or phone", "Mon–Fri, 9 AM–5 PM PT", "Confirmation within the hour" ].map(t => (
              <div key={t} style={{ display: "flex", gap: 10, alignItems: "baseline" }}>
                <span style={{ fontSize: 10, color: "var(--wave-coral)" }}>✺</span>
                <span style={{ fontSize: 14, color: "var(--fg-2)" }}>{t}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ width: 150, flexShrink: 0, background: "var(--wave-butter)", border: "1.5px solid var(--wave-ink)", borderRadius: 12, boxShadow: "5px 5px 0 0 var(--wave-ink)", display: "flex", flexDirection: "column", alignItems: "center", padding: "14px 12px", gap: 8 }}>
          <div style={{ display: "flex", gap: -8, position: "relative" }}>
            <div style={{ width: 52, height: 52, borderRadius: "50%", background: "var(--wave-coral)", border: "1.5px solid var(--wave-ink)", backgroundImage: "url('assets/isaac.png')", backgroundSize: "cover", backgroundPosition: "center top", position: "relative", zIndex: 2 }}/>
            <div style={{ width: 52, height: 52, borderRadius: "50%", background: "var(--wave-cobalt)", border: "1.5px solid var(--wave-ink)", backgroundImage: "url('assets/julian.png')", backgroundSize: "cover", backgroundPosition: "center top", marginLeft: -16, zIndex: 1 }}/>
          </div>
          <span style={{ fontFamily: "var(--font-condensed)", textTransform: "uppercase", fontSize: 10, letterSpacing: "0.14em" }}>ISAAC &amp; JULIAN</span>
        </div>
      </div>
      <p className="eyebrow" style={{ marginBottom: 12 }}>Pick a time that works</p>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 24 }}>
        {SLOTS.flatMap(({ day, times }) => times.map(time => {
          const key = `${day}-${time}`;
          const on = selected === key;
          return (
            <button key={key} type="button" onClick={() => setSelected(on ? null : key)}
              style={{
                fontFamily: "var(--font-sans)", fontSize: 13, fontWeight: on ? 700 : 400,
                padding: "8px 14px", borderRadius: 10, textAlign: "left",
                border: `1.5px solid ${on ? "var(--wave-cobalt)" : "var(--wave-ink)"}`,
                background: on ? "var(--wave-cobalt)" : "var(--wave-cream-warm)",
                color: on ? "var(--wave-cream)" : "var(--fg-1)",
              }}>
              <span style={{ display: "block", fontFamily: "var(--font-condensed)", textTransform: "uppercase", letterSpacing: "0.12em", fontSize: 10, opacity: 0.7, marginBottom: 2 }}>{day}</span>
              {time}
            </button>
          );
        }))}
      </div>
      <Button variant={selected ? "coral" : "ink"} size="lg" onClick={() => selected && alert(`Booked! ${selected.replace("-", " at ")}`)}>
        {selected ? `Book ${selected.split("-")[0]} at ${selected.split("-").slice(1).join("")} →` : "Pick a time above"}
      </Button>
    </div>
  );
}

function SuccessState({ onClose }) {
  return (
    <div style={{ textAlign: "center", padding: "24px 0" }}>
      <div style={{ width: 64, height: 64, borderRadius: "50%", background: "var(--wave-butter)", border: "1.5px solid var(--wave-ink)", margin: "0 auto 20px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26 }}>✓</div>
      <h2 className="display" style={{ fontSize: "clamp(36px, 5vw, 56px)", marginBottom: 12 }}>Got it.</h2>
      <p style={{ fontSize: 17, color: "var(--fg-2)", maxWidth: "40ch", margin: "0 auto 28px", lineHeight: 1.5 }}>
        We'll read what you sent and write back within a day — whether we're the right fit or not.
      </p>
      <Button variant="ghost" onClick={onClose}>Close</Button>
    </div>
  );
}

// ─── MARQUEE BANNER ────────────────────────────────────────────────────────

function Marquee({ items, color = "ink" }) {
  const bg = color === "ink" ? "var(--wave-ink)" : "var(--wave-coral)";
  const fg = color === "ink" ? "var(--wave-cream)" : "var(--wave-ink)";
  const accent = color === "ink" ? "var(--wave-butter)" : "var(--wave-cream)";
  return (
    <div style={{ borderTop: "1.5px solid var(--wave-ink)", borderBottom: "1.5px solid var(--wave-ink)", background: bg, color: fg, overflow: "hidden", padding: "14px 0" }}>
      <div style={{ display: "flex", gap: 48, whiteSpace: "nowrap", fontFamily: "var(--font-condensed)", textTransform: "uppercase", letterSpacing: "0.16em", fontSize: 14, animation: "wv-marquee 36s linear infinite", width: "max-content" }}>
        {[...items, ...items].map((item, i) => (
          <span key={i}>{item}<span style={{ color: accent, marginLeft: 48 }}>✺</span></span>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, {
  Logo, Button, Nav, Footer, ContactModal, Marquee,
  navigate, scrollToId,
});
