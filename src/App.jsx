import { useState, useEffect } from "react";

/* ─────────────────────────────────────────────────────
   WHATSAPP LINKS
───────────────────────────────────────────────────── */
const WA = {
  demo:    "https://wa.me/50661709671?text=Hola%20Azynt,%20quiero%20una%20demostraci%C3%B3n.",
  citas:   "https://wa.me/50661709671?text=Hola%20Azynt,%20quiero%20m%C3%A1s%20citas.",
  verDemo: "https://wa.me/50661709671?text=Hola%20Azynt,%20quiero%20ver%20una%20demostraci%C3%B3n.",
  auto:    "https://wa.me/50661709671?text=Hola%20Azynt,%20quiero%20automatizar%20mi%20cl%C3%ADnica.",
  web:     "https://wa.me/50661709671?text=Hola%20Azynt,%20estaba%20viendo%20su%20web%20y%20tengo%20una%20pregunta.",
};

/* ─────────────────────────────────────────────────────
   CSS (animations, hover effects, responsive layout)
───────────────────────────────────────────────────── */
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }

  /* ── Azynt Color System ── */
  :root {
    --az-bg-base:    #F7F7FA;   /* blanco roto / gris ultra claro — base del sitio */
    --az-bg-alt:     #F2F2F7;   /* secciones alternadas (antes #F5F7FA) */
    --az-bg-card:    #FAFAFD;   /* tarjetas blancas — ligeramente off-white */
    --az-violet:     #4F36F5;
    --az-violet-dim: rgba(79,54,245,0.06);  /* halo hero */
    --az-ink:        #030712;
  }

  body { background: var(--az-bg-base); }

  @keyframes az-float {
    0%, 100% { transform: translateY(0px); }
    50%       { transform: translateY(-14px); }
  }
  @keyframes az-msg-in {
    from { opacity: 0; transform: translateY(5px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes az-wapulse {
    0%, 100% { box-shadow: 0 8px 24px rgba(37,211,102,0.42); }
    50%       { box-shadow: 0 10px 36px rgba(37,211,102,0.65); }
  }
  @keyframes az-fadein {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* Hero layout */
  .az-hero-inner {
    display: flex;
    flex-direction: column;
    gap: 56px;
  }
  @media (min-width: 820px) {
    .az-hero-inner {
      flex-direction: row;
      align-items: center;
      gap: 64px;
    }
  }
  .az-phone-col {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-shrink: 0;
  }

  /* Card grids */
  .az-grid-3 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 22px;
  }

  /* Navbar */
  .az-nav-cta { transition: background 0.2s, transform 0.18s, box-shadow 0.18s; }
  .az-nav-cta:hover {
    background: #5D47FF !important;
    transform: translateY(-1px);
    box-shadow: 0 8px 22px rgba(79,54,245,0.32) !important;
  }

  /* Hero buttons */
  .az-btn-wa  { transition: filter 0.2s, transform 0.2s; }
  .az-btn-wa:hover { filter: brightness(1.08); transform: translateY(-2px); }
  .az-btn-ghost { transition: background 0.2s, border-color 0.2s, transform 0.2s; }
  .az-btn-ghost:hover {
    background: rgba(79,54,245,0.05) !important;
    border-color: rgba(79,54,245,0.7) !important;
    transform: translateY(-1px);
  }

  /* Problem cards */
  .az-prob-card { transition: transform 0.25s ease, box-shadow 0.25s ease; }
  .az-prob-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 14px 36px rgba(0,0,0,0.09) !important;
  }

  /* Benefit cards */
  .az-benefit-card {
    transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
    position: relative;
    overflow: hidden;
  }
  .az-benefit-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg, #4F36F5, rgba(79,54,245,0.2));
    opacity: 0;
    transition: opacity 0.3s;
  }
  .az-benefit-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 22px 52px rgba(79,54,245,0.13) !important;
    border-color: #4F36F5 !important;
  }
  .az-benefit-card:hover::before { opacity: 1; }

  /* Floating WA */
  .az-float-wa {
    animation: az-wapulse 2.8s ease-in-out infinite;
    transition: transform 0.2s;
  }
  .az-float-wa:hover { transform: scale(1.1); }

  /* Video player hover */
  .az-play-btn { transition: background 0.2s, transform 0.2s; }
  .az-play-btn:hover {
    background: rgba(255,255,255,0.22) !important;
    transform: scale(1.08);
  }

  /* Flow connector line (HowItWorks) */
  @keyframes az-flow-pulse {
    0%, 100% { opacity: 0.4; }
    50%       { opacity: 1; }
  }
  .az-flow-dot {
    animation: az-flow-pulse 2.4s ease-in-out infinite;
  }

  /* Stats strip */
  .az-stat-item {
    transition: transform 0.22s ease;
  }
  .az-stat-item:hover { transform: translateY(-2px); }

  /* Trust badge */
  @keyframes az-badge-glow {
    0%, 100% { box-shadow: 0 0 0 0 rgba(37,211,102,0.0); }
    50%       { box-shadow: 0 0 0 6px rgba(37,211,102,0.12); }
  }
  .az-trust-badge {
    animation: az-badge-glow 3s ease-in-out infinite;
  }

  /* Problem card urgency */
  .az-prob-card-v2 { transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease; }
  .az-prob-card-v2:hover {
    transform: translateY(-4px);
    box-shadow: 0 16px 40px rgba(0,0,0,0.08) !important;
    border-color: rgba(239,68,68,0.3) !important;
  }

  /* Mobile: hero phone smaller */
  @media (max-width: 480px) {
    .az-phone-scale { transform: scale(0.82); transform-origin: center top; }
    .az-hero-inner  { gap: 32px !important; }
    .az-cta-stack   { flex-direction: column !important; }
    .az-cta-stack a,
    .az-cta-stack button { width: 100% !important; justify-content: center !important; }
  }

  /* Demo video real embed */
  .az-video-wrapper {
    position: relative;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 32px 64px rgba(0,0,0,0.2), 0 8px 24px rgba(79,54,245,0.12);
    background: #000;
    aspect-ratio: 16/9;
  }
  .az-video-wrapper iframe {
    width: 100%; height: 100%;
    border: none; display: block;
  }

  /* Navbar tagline update */
  .az-nav-tagline { display: inline; }
  @media (max-width: 520px) { .az-nav-tagline { display: none; } }

  /* Social proof bar */
  .az-proof-bar {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 24px 40px;
  }
`;

/* ─────────────────────────────────────────────────────
   LOGO IMAGE
───────────────────────────────────────────────────── */
function AzyntLogo({ invert = false }) {
  return (
    <img 
      src="/logo.jpg" 
      alt="Azynt Logo" 
      width="48" 
      height="48"
      style={{ 
        objectFit: 'contain',
        filter: invert ? 'brightness(0) invert(1)' : 'none'
      }}
    />
  );
}

/* ─────────────────────────────────────────────────────
   SVG: WHATSAPP ICON
───────────────────────────────────────────────────── */
function WAIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────
   SVG: CIRCUIT BACKGROUND PATTERN
   Identidad del banner: líneas + nodos geométricos
   Opacidad 3–6% máximo — nunca compite con el contenido
───────────────────────────────────────────────────── */
function CircuitBg({ uid, opacity = 0.042 }) {
  return (
    <svg
      aria-hidden="true"
      style={{
        position: "absolute", inset: 0,
        width: "100%", height: "100%",
        opacity, pointerEvents: "none", userSelect: "none",
      }}
    >
      <defs>
        {/* Patrón inspirado en el banner: líneas L-shape + nodos circulares */}
        <pattern id={`az-cp-${uid}`} x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
          {/* L-paths geométricos — estética nodo-circuito del banner */}
          <line x1="0"  y1="30" x2="30" y2="30"  stroke="#4F36F5" strokeWidth="0.6" opacity="0.9"/>
          <line x1="30" y1="0"  x2="30" y2="30"  stroke="#4F36F5" strokeWidth="0.6" opacity="0.9"/>
          <line x1="90" y1="90" x2="120" y2="90" stroke="#4F36F5" strokeWidth="0.6" opacity="0.6"/>
          <line x1="90" y1="90" x2="90" y2="120" stroke="#4F36F5" strokeWidth="0.6" opacity="0.6"/>
          {/* Conectores diagonales muy tenues */}
          <line x1="30" y1="30" x2="90" y2="30"  stroke="#030712" strokeWidth="0.35" opacity="0.4"/>
          <line x1="90" y1="30" x2="90" y2="90"  stroke="#030712" strokeWidth="0.35" opacity="0.4"/>
          <line x1="30" y1="30" x2="30" y2="90"  stroke="#4F36F5" strokeWidth="0.35" opacity="0.28"/>
          <line x1="30" y1="90" x2="90" y2="90"  stroke="#4F36F5" strokeWidth="0.35" opacity="0.28"/>
          {/* Nodos — círculos en las intersecciones */}
          <circle cx="30" cy="30" r="2.8" fill="#4F36F5" opacity="0.9"/>
          <circle cx="90" cy="90" r="2.8" fill="#4F36F5" opacity="0.55"/>
          <circle cx="90" cy="30" r="1.8" fill="#4F36F5" opacity="0.45"/>
          <circle cx="30" cy="90" r="1.8" fill="#030712" opacity="0.3"/>
          {/* Micro-cuadrado decorativo en nodo principal */}
          <rect x="27.5" y="27.5" width="5" height="5" rx="0.8"
                fill="none" stroke="#4F36F5" strokeWidth="0.5" opacity="0.5"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#az-cp-${uid})`}/>
    </svg>
  );
}

/* Halo difuso violeta — capa extra para secciones clave */
function VioletHalo({ top = "30%", left = "60%", size = 680, opacity = 0.055 }) {
  return (
    <div aria-hidden="true" style={{
      position: "absolute",
      top, left,
      width: size, height: size,
      background: `radial-gradient(circle, rgba(79,54,245,${opacity}) 0%, transparent 65%)`,
      transform: "translate(-50%,-50%)",
      pointerEvents: "none", userSelect: "none",
    }}/>
  );
}

/* Divisor de sección — línea geométrica muy sutil */
function SectionDivider() {
  return (
    <div aria-hidden="true" style={{
      height: 1,
      background: "linear-gradient(90deg, transparent 0%, rgba(79,54,245,0.10) 30%, rgba(79,54,245,0.10) 70%, transparent 100%)",
      margin: 0,
    }}/>
  );
}

/* ─────────────────────────────────────────────────────
   IPHONE MOCKUP  (animated WhatsApp conversation)
───────────────────────────────────────────────────── */
const CHAT_MSGS = [
  { from: "user", text: "Hola, ¿cuánto cuesta una limpieza dental?",           time: "10:31" },
  { from: "bot",  text: "¡Hola! 😊 Una limpieza dental cuesta ₡25,000. ¿Te agendo una cita?", time: "10:31" },
  { from: "user", text: "Sí, ¿tienen disponibilidad mañana?",                  time: "10:32" },
  { from: "bot",  text: "✅ ¡Claro! Tenemos espacio mañana a las 3:00 pm. ¿Te confirmo?", time: "10:32" },
  { from: "user", text: "¡Perfecto! 👍",                                       time: "10:33" },
  { from: "bot",  text: "🎉 Cita confirmada para mañana 3:00 pm. Te enviamos recordatorio.", time: "10:33" },
];

function IPhone() {
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    if (visible < CHAT_MSGS.length) {
      const t = setTimeout(() => setVisible(n => n + 1), visible === 0 ? 900 : 1050);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => setVisible(0), 3000);
      return () => clearTimeout(t);
    }
  }, [visible]);

  return (
    <div style={{ animation: "az-float 4.2s ease-in-out infinite", filter: "drop-shadow(0 28px 56px rgba(79,54,245,0.18)) drop-shadow(0 6px 16px rgba(0,0,0,0.14))" }}>
      {/* Phone shell */}
      <div style={{
        width: 258, height: 516,
        background: "#1a1a1c",
        borderRadius: 44, padding: 9,
        position: "relative",
        boxShadow: "0 0 0 2px #2a2a2c, inset 0 0 0 1px rgba(255,255,255,0.04)",
      }}>
        {/* Physical buttons */}
        {[
          { l: true,  t: 88,  h: 26 },
          { l: true,  t: 124, h: 50 },
          { l: true,  t: 184, h: 50 },
          { l: false, t: 138, h: 70 },
        ].map((b, i) => (
          <div key={i} style={{
            position: "absolute",
            [b.l ? "left" : "right"]: -2.5,
            top: b.t, width: 2.5, height: b.h,
            background: "#2a2a2c", borderRadius: 2,
          }}/>
        ))}

        {/* Screen */}
        <div style={{
          width: "100%", height: "100%",
          background: "white", borderRadius: 36,
          overflow: "hidden",
          display: "flex", flexDirection: "column",
        }}>
          {/* Status bar */}
          <div style={{ background: "#075E54", padding: "8px 14px 3px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ color: "white", fontSize: 10, fontWeight: 600, fontFamily: "Inter,sans-serif" }}>9:41</span>
            <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
              <svg width="11" height="8" viewBox="0 0 12 8" fill="white">
                <rect x="0"   y="3.5" width="2" height="4.5" rx="0.4"/>
                <rect x="3.3" y="2"   width="2" height="6"   rx="0.4"/>
                <rect x="6.6" y="0.5" width="2" height="7.5" rx="0.4"/>
                <rect x="9.9" y="0"   width="2" height="8"   rx="0.4"/>
              </svg>
              <span style={{ color: "white", fontSize: 9, fontFamily: "Inter,sans-serif" }}>100%</span>
            </div>
          </div>

          {/* WA header bar */}
          <div style={{ background: "#075E54", padding: "5px 12px 9px", display: "flex", alignItems: "center", gap: 9 }}>
            <div style={{
              width: 32, height: 32, borderRadius: "50%",
              background: "linear-gradient(135deg,#4F36F5,#7B6EF5)",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
            }}>
              <span style={{ color: "white", fontSize: 12, fontWeight: 700, fontFamily: "Space Grotesk,sans-serif" }}>A</span>
            </div>
            <div>
              <div style={{ color: "white", fontWeight: 600, fontSize: 11, fontFamily: "Inter,sans-serif" }}>Azynt Assistant</div>
              <div style={{ color: "#B2DFDB", fontSize: 8.5, fontFamily: "Inter,sans-serif" }}>● en línea ahora</div>
            </div>
          </div>

          {/* Chat messages */}
          <div style={{
            flex: 1, background: "#ECE5DD",
            padding: "6px 6px", display: "flex",
            flexDirection: "column", gap: 4, overflowY: "auto",
          }}>
            {CHAT_MSGS.slice(0, visible).map((m, i) => (
              <div key={i} style={{
                display: "flex",
                justifyContent: m.from === "user" ? "flex-end" : "flex-start",
                animation: "az-msg-in 0.22s ease-out",
              }}>
                <div style={{
                  maxWidth: "84%",
                  background: m.from === "user" ? "#DCF8C6" : "#fff",
                  borderRadius: m.from === "user" ? "12px 12px 2px 12px" : "12px 12px 12px 2px",
                  padding: "5px 8px",
                  boxShadow: "0 1px 1px rgba(0,0,0,0.06)",
                }}>
                  <p style={{ margin: 0, fontSize: 9.5, color: "#111", fontFamily: "Inter,sans-serif", lineHeight: 1.35 }}>{m.text}</p>
                  <p style={{ margin: "2px 0 0", fontSize: 7.5, color: "#8696A0", textAlign: "right", fontFamily: "Inter,sans-serif" }}>
                    {m.time}{m.from === "bot" && " ✓✓"}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Input bar */}
          <div style={{ background: "#F0F0F0", padding: "5px 6px", display: "flex", alignItems: "center", gap: 5 }}>
            <div style={{ flex: 1, background: "white", borderRadius: 20, padding: "4px 10px", fontSize: 9, color: "#8696A0", fontFamily: "Inter,sans-serif" }}>
              Escribe un mensaje...
            </div>
            <div style={{ width: 24, height: 24, borderRadius: "50%", background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="white"><path d="M2 21L23 12 2 3v7l15 2-15 2v7z"/></svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────
   NAVBAR
───────────────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: "rgba(247,247,250,0.90)",
      backdropFilter: "blur(16px)",
      WebkitBackdropFilter: "blur(16px)",
      borderBottom: `1px solid ${scrolled ? "rgba(79,54,245,0.10)" : "transparent"}`,
      transition: "border-color 0.3s ease",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", height: 70, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <AzyntLogo/>
          <div>
            <div style={{ fontFamily: "Space Grotesk,sans-serif", fontWeight: 700, fontSize: 18, letterSpacing: "-0.01em", color: "#030712", lineHeight: 1 }}>AZYNT</div>
            <div className="az-nav-tagline" style={{ fontFamily: "Inter,sans-serif", fontSize: 10, color: "#9CA3AF", marginTop: 2 }}>Más citas. Menos pérdidas.</div>
          </div>
        </div>

        {/* CTA */}
        <a
          href={WA.demo} target="_blank" rel="noopener noreferrer"
          className="az-nav-cta"
          style={{
            display: "flex", alignItems: "center", gap: 7,
            background: "#4F36F5", color: "white",
            padding: "10px 20px", borderRadius: 10,
            fontFamily: "Space Grotesk,sans-serif", fontWeight: 600, fontSize: 14,
            textDecoration: "none",
            boxShadow: "0 4px 14px rgba(79,54,245,0.24)",
          }}
        >
          <WAIcon size={15}/>
          Solicitar demo
        </a>
      </div>
    </nav>
  );
}

/* ─────────────────────────────────────────────────────
   HERO
───────────────────────────────────────────────────── */
function Hero() {
  const scrollToDemo = () => document.getElementById("az-demo")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #F7F7FA 0%, #F4F4F9 55%, #F2F2F7 100%)",
      display: "flex", alignItems: "center",
      paddingTop: 92, paddingBottom: 80,
      position: "relative", overflow: "hidden",
    }}>
      {/* Halo primario — violeta difuso, identidad del banner */}
      <VioletHalo top="38%" left="52%" size={820} opacity={0.058}/>
      {/* Halo secundario — esquina superior derecha */}
      <VioletHalo top="-8%" left="85%" size={500} opacity={0.035}/>
      {/* Halo terciario — esquina inferior izquierda */}
      <VioletHalo top="95%" left="10%" size={400} opacity={0.028}/>
      <CircuitBg uid="hero" opacity={0.038}/>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", width: "100%", position: "relative", zIndex: 1 }}>
        <div className="az-hero-inner">

          {/* ── Left: content ── */}
          <div style={{ flex: 1 }}>
            {/* Badge — urgency focused */}
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "rgba(37,211,102,0.08)",
              border: "1px solid rgba(37,211,102,0.22)",
              borderRadius: 100, padding: "6px 14px", marginBottom: 28,
            }}>
              <span style={{ fontSize: 13 }}>🦷</span>
              <span style={{ fontFamily: "Inter,sans-serif", fontSize: 12.5, fontWeight: 500, color: "#16a34a" }}>
                Para clínicas dentales y estéticas en Costa Rica
              </span>
            </div>

            {/* Headline — loss aversion */}
            <h1 style={{
              fontFamily: "Space Grotesk,sans-serif",
              fontSize: "clamp(34px, 4.2vw, 58px)",
              fontWeight: 700, lineHeight: 1.08,
              color: "#030712", letterSpacing: "-0.03em",
              marginBottom: 22, maxWidth: 560,
            }}>
              Nunca vuelvas a perder un paciente por responder tarde.
            </h1>

            {/* Subtitle — result-centric, not tech-centric */}
            <p style={{
              fontFamily: "Inter,sans-serif",
              fontSize: "clamp(15px, 1.5vw, 17px)",
              lineHeight: 1.72, color: "#6B7280",
              marginBottom: 30, maxWidth: 490,
            }}>
              Cada mensaje sin respuesta es una cita perdida. Azynt atiende a tus pacientes por WhatsApp en segundos — 24/7, aunque tu clínica esté cerrada — y convierte conversaciones en citas confirmadas.
            </p>

            {/* Checkmarks — result-oriented */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 38 }}>
              {[
                "Respuesta inmediata, incluso a medianoche.",
                "Citas agendadas sin que tu equipo intervenga.",
                "Cero pacientes perdidos por demora.",
                "Disponible 24/7, fines de semana y feriados.",
              ].map(item => (
                <div key={item} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{
                    width: 20, height: 20, borderRadius: "50%",
                    background: "rgba(79,54,245,0.1)",
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                  }}>
                    <svg width="10" height="8" viewBox="0 0 12 9" fill="none">
                      <path d="M1 4.5L4.5 8L11 1" stroke="#4F36F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span style={{ fontFamily: "Inter,sans-serif", fontSize: 14, fontWeight: 500, color: "#374151" }}>{item}</span>
                </div>
              ))}
            </div>

            {/* CTAs — dominant WhatsApp primary */}
            <div className="az-cta-stack" style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 28 }}>
              <a
                href={WA.citas} target="_blank" rel="noopener noreferrer"
                className="az-btn-wa"
                style={{
                  display: "flex", alignItems: "center", gap: 8,
                  background: "#25D366", color: "white",
                  padding: "15px 26px", borderRadius: 12,
                  fontFamily: "Space Grotesk,sans-serif", fontWeight: 700, fontSize: 16,
                  textDecoration: "none",
                  boxShadow: "0 4px 20px rgba(37,211,102,0.35)",
                }}
              >
                <WAIcon size={18}/>
                Quiero más citas ahora
              </a>
              <button
                onClick={scrollToDemo}
                className="az-btn-ghost"
                style={{
                  display: "flex", alignItems: "center", gap: 7,
                  background: "transparent", color: "#4F36F5",
                  border: "1.5px solid rgba(79,54,245,0.35)",
                  padding: "14px 22px", borderRadius: 12,
                  fontFamily: "Space Grotesk,sans-serif", fontWeight: 600, fontSize: 15,
                  cursor: "pointer",
                }}
              >
                Ver cómo funciona
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
            </div>

            {/* Social proof micro strip */}
            <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
              <div className="az-trust-badge" style={{
                display: "inline-flex", alignItems: "center", gap: 6,
                background: "rgba(37,211,102,0.07)",
                border: "1px solid rgba(37,211,102,0.18)",
                borderRadius: 8, padding: "5px 10px",
              }}>
                <span style={{ fontSize: 11 }}>✅</span>
                <span style={{ fontFamily: "Inter,sans-serif", fontSize: 11.5, color: "#15803d", fontWeight: 500 }}>Sin contratos largos</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ display: "flex" }}>
                  {["#4F36F5","#7B6EF5","#25D366"].map((c, i) => (
                    <div key={i} style={{
                      width: 22, height: 22, borderRadius: "50%",
                      background: c, border: "2px solid white",
                      marginLeft: i === 0 ? 0 : -7, zIndex: 3 - i,
                    }}/>
                  ))}
                </div>
                <span style={{ fontFamily: "Inter,sans-serif", fontSize: 11.5, color: "#6B7280" }}>
                  Clínicas en Costa Rica confían en Azynt
                </span>
              </div>
            </div>
          </div>

          {/* ── Right: iPhone ── */}
          <div className="az-phone-col">
            <div className="az-phone-scale">
              <IPhone/>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────
   PROBLEM SECTION
───────────────────────────────────────────────────── */
const PROBLEMS = [
  {
    emoji: "🕐",
    stat: "El 62%",
    statSub: "de los pacientes elige otra clínica si no reciben respuesta en menos de 1 hora.",
    title: "Respuestas tardías = pacientes perdidos",
    desc:  "Un mensaje sin responder a las 9pm no es solo un inconveniente. Es una cita que se fue a la competencia.",
  },
  {
    emoji: "📅",
    stat: "3–5 horas",
    statSub: "al día pierde tu recepción respondiendo preguntas repetitivas por WhatsApp.",
    title: "Tu equipo saturado no puede vender",
    desc:  "Mientras responden manualmente, nadie está captando nuevos pacientes ni dando seguimiento a los existentes.",
  },
  {
    emoji: "💸",
    stat: "Cada cita perdida",
    statSub: "equivale a ₡30,000–₡80,000 que nunca entraron a tu caja.",
    title: "El costo invisible de responder tarde",
    desc:  "No son solo citas. Son limpiezas, tratamientos, ortodoncia. El impacto económico se acumula todos los meses.",
  },
];

function Problem() {
  return (
    <section style={{ background: "var(--az-bg-alt)", padding: "96px 24px", position: "relative", overflow: "hidden" }}>
      <VioletHalo top="50%" left="90%" size={480} opacity={0.038}/>
      <CircuitBg uid="prob" opacity={0.034}/>
      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          {/* Section eyebrow */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            background: "rgba(239,68,68,0.07)", border: "1px solid rgba(239,68,68,0.15)",
            borderRadius: 100, padding: "5px 12px", marginBottom: 18,
          }}>
            <span style={{ fontSize: 12 }}>⚠️</span>
            <span style={{ fontFamily: "Inter,sans-serif", fontSize: 12, fontWeight: 500, color: "#dc2626" }}>
              El problema real de tu clínica
            </span>
          </div>

          <h2 style={{
            fontFamily: "Space Grotesk,sans-serif",
            fontSize: "clamp(26px, 3vw, 42px)",
            fontWeight: 700, color: "#030712", letterSpacing: "-0.025em",
            maxWidth: 620, margin: "0 auto 14px",
          }}>
            No estás perdiendo pacientes por falta de calidad. Los estás perdiendo por responder tarde.
          </h2>
          <p style={{ fontFamily: "Inter,sans-serif", fontSize: 16, color: "#6B7280", maxWidth: 420, margin: "0 auto", lineHeight: 1.65 }}>
            Cada hora sin respuesta es una oportunidad que se le regala a la competencia.
          </p>
        </div>

        <div className="az-grid-3">
          {PROBLEMS.map(p => (
            <div key={p.title} className="az-prob-card az-prob-card-v2" style={{
              background: "var(--az-bg-card)",
              border: "1px solid rgba(0,0,0,0.06)",
              borderRadius: 18,
              padding: "28px 24px",
              boxShadow: "0 4px 16px rgba(0,0,0,0.035)",
            }}>
              <div style={{ fontSize: 28, marginBottom: 14 }}>{p.emoji}</div>
              {/* Stat callout */}
              <div style={{ marginBottom: 14 }}>
                <div style={{ fontFamily: "Space Grotesk,sans-serif", fontSize: 22, fontWeight: 700, color: "#dc2626", lineHeight: 1.1 }}>{p.stat}</div>
                <div style={{ fontFamily: "Inter,sans-serif", fontSize: 12, color: "#9CA3AF", lineHeight: 1.5, marginTop: 3 }}>{p.statSub}</div>
              </div>
              <h3 style={{ fontFamily: "Space Grotesk,sans-serif", fontSize: 16, fontWeight: 700, color: "#030712", marginBottom: 8 }}>{p.title}</h3>
              <p style={{ fontFamily: "Inter,sans-serif", fontSize: 14, color: "#6B7280", lineHeight: 1.65, margin: 0 }}>{p.desc}</p>
            </div>
          ))}
        </div>

        {/* Bridge to solution */}
        <div style={{ textAlign: "center", marginTop: 52 }}>
          <p style={{ fontFamily: "Inter,sans-serif", fontSize: 15, color: "#6B7280", marginBottom: 20 }}>
            Existe una solución que trabaja por ti mientras duermes.
          </p>
          <a
            href={WA.citas} target="_blank" rel="noopener noreferrer"
            className="az-btn-wa"
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "#25D366", color: "white",
              padding: "13px 24px", borderRadius: 11,
              fontFamily: "Space Grotesk,sans-serif", fontWeight: 600, fontSize: 14.5,
              textDecoration: "none",
              boxShadow: "0 4px 14px rgba(37,211,102,0.28)",
            }}
          >
            <WAIcon size={16}/>
            Dejar de perder pacientes
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────
   HOW IT WORKS
───────────────────────────────────────────────────── */
/* SVG illustrations for each step — stroke-based, brand-colored */
const StepIcons = [
  /* 01 Paciente escribe — chat bubble */
  ({ c }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="3" width="20" height="14" rx="3" stroke={c} strokeWidth="1.65"/>
      <circle cx="8"  cy="10" r="1.3" fill={c}/>
      <circle cx="12" cy="10" r="1.3" fill={c}/>
      <circle cx="16" cy="10" r="1.3" fill={c}/>
      <path d="M7 17 L7 21 L12 17" stroke={c} strokeWidth="1.65" strokeLinejoin="round" fill="none"/>
    </svg>
  ),
  /* 02 Azynt responde — lightning bolt */
  ({ c }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M13 2 L4 14 L11 14 L11 22 L20 10 L13 10 Z"
            stroke={c} strokeWidth="1.65" strokeLinejoin="round" fill={c} fillOpacity="0.12"/>
    </svg>
  ),
  /* 03 Resuelve dudas — speech bubble with ? */
  ({ c }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"
            stroke={c} strokeWidth="1.65" strokeLinejoin="round"/>
      <path d="M9.5 9C9.5 7.6 10.6 6.5 12 6.5S14.5 7.6 14.5 9C14.5 10.4 12 11 12 12.5"
            stroke={c} strokeWidth="1.65" strokeLinecap="round"/>
      <circle cx="12" cy="15" r="0.9" fill={c}/>
    </svg>
  ),
  /* 04 Agenda automáticamente — calendar + check */
  ({ c }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="4" width="18" height="17" rx="2.5" stroke={c} strokeWidth="1.65"/>
      <line x1="3"  y1="10" x2="21" y2="10" stroke={c} strokeWidth="1.65"/>
      <line x1="8"  y1="2"  x2="8"  y2="6"  stroke={c} strokeWidth="1.65" strokeLinecap="round"/>
      <line x1="16" y1="2"  x2="16" y2="6"  stroke={c} strokeWidth="1.65" strokeLinecap="round"/>
      <path d="M7.5 15.5 L10 18 L16.5 13"
            stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  /* 05 La clínica recibe la cita — inbox/tray with check */
  ({ c }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M3 8h18M3 8v11a2 2 0 002 2h14a2 2 0 002-2V8M3 8l2-5h14l2 5"
            stroke={c} strokeWidth="1.65" strokeLinejoin="round"/>
      <path d="M9 14 L11 16 L15 12"
            stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
];

const STEPS = [
  { n: "01", title: "Tu paciente escribe",         result: "No importa si son las 11pm.",  desc: "Un paciente envía un mensaje por WhatsApp en cualquier momento del día o la noche. Sin importar si tu clínica está abierta." },
  { n: "02", title: "Azynt responde al instante",  result: "En segundos, no en horas.",     desc: "El asistente responde de inmediato con el tono y la información de tu clínica. El paciente siente que alguien lo atendió." },
  { n: "03", title: "Resuelve todas sus dudas",    result: "Precios, horarios, seguros.",   desc: "Responde las preguntas más frecuentes: servicios, tarifas, ubicación, disponibilidad. El paciente queda satisfecho." },
  { n: "04", title: "Propone y confirma la cita",  result: "Agenda llena automáticamente.", desc: "Ofrece horarios disponibles y confirma la cita sin que nadie en tu equipo tenga que intervenir. Sin fricciones." },
  { n: "05", title: "Tu clínica recibe todo listo",result: "Tú solo atiendes al paciente.", desc: "Tu equipo recibe la cita organizada, con todos los datos del paciente, lista para atender. Sin doble trabajo." },
];

function HowItWorks() {
  return (
    <section style={{ background: "var(--az-bg-base)", padding: "96px 24px", position: "relative", overflow: "hidden" }}>
      <VioletHalo top="20%" left="5%" size={420} opacity={0.032}/>
      <CircuitBg uid="how" opacity={0.030}/>
      <div style={{ maxWidth: 860, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          {/* Eyebrow */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            background: "rgba(79,54,245,0.07)", border: "1px solid rgba(79,54,245,0.15)",
            borderRadius: 100, padding: "5px 12px", marginBottom: 18,
          }}>
            <span style={{ fontSize: 12 }}>⚙️</span>
            <span style={{ fontFamily: "Inter,sans-serif", fontSize: 12, fontWeight: 500, color: "#4F36F5" }}>
              Cómo convierte mensajes en citas
            </span>
          </div>

          <h2 style={{
            fontFamily: "Space Grotesk,sans-serif",
            fontSize: "clamp(26px, 3vw, 42px)",
            fontWeight: 700, color: "#030712", letterSpacing: "-0.025em", marginBottom: 12,
          }}>
            De mensaje a cita confirmada.<br/>En segundos.
          </h2>
          <p style={{ fontFamily: "Inter,sans-serif", fontSize: 15.5, color: "#6B7280", maxWidth: 440, margin: "0 auto", lineHeight: 1.65 }}>
            Mientras tu equipo descansa, Azynt trabaja. Así luce el flujo completo.
          </p>
        </div>

        {/* Flow label strip */}
        <div style={{
          display: "flex", justifyContent: "center", alignItems: "center",
          gap: 8, flexWrap: "wrap", marginBottom: 48,
        }}>
          {["Paciente", "→", "WhatsApp", "→", "Azynt", "→", "Agenda", "→", "Tu Clínica"].map((item, i) => (
            <span key={i} style={{
              fontFamily: item === "→" ? "Inter,sans-serif" : "Space Grotesk,sans-serif",
              fontSize: item === "→" ? 16 : 12,
              fontWeight: item === "→" ? 400 : 600,
              color: item === "→" ? "#D1D5DB" : i === 4 ? "#4F36F5" : "#374151",
              background: item === "→" ? "transparent" : i === 4 ? "rgba(79,54,245,0.08)" : "rgba(0,0,0,0.04)",
              padding: item === "→" ? 0 : "4px 10px",
              borderRadius: 6,
              letterSpacing: item === "→" ? 0 : "0.02em",
            }}>{item}</span>
          ))}
        </div>

        <div style={{ position: "relative" }}>
          {/* Vertical connector — circuit-inspired */}
          <div style={{
            position: "absolute", left: 27, top: 28, bottom: 28, width: 2,
            background: "linear-gradient(to bottom, #4F36F5 0%, rgba(79,54,245,0.07) 100%)",
            borderRadius: 2,
          }}/>

          <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
            {STEPS.map((s, i) => {
              const Icon    = StepIcons[i];
              const active  = i === 0;
              const iconClr = active ? "white" : "#4F36F5";
              return (
                <div key={i} style={{ display: "flex", gap: 28, alignItems: "flex-start" }}>

                  {/* Step circle with SVG illustration */}
                  <div style={{
                    width: 56, height: 56, borderRadius: "50%",
                    background: active ? "#4F36F5" : "var(--az-bg-card)",
                    border: `2px solid ${active ? "#4F36F5" : "rgba(79,54,245,0.22)"}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0, zIndex: 1,
                    boxShadow: active
                      ? "0 8px 24px rgba(79,54,245,0.28)"
                      : "0 2px 10px rgba(79,54,245,0.08)",
                  }}>
                    <Icon c={iconClr}/>
                  </div>

                  {/* Step content */}
                  <div style={{ paddingTop: 10, flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 5, flexWrap: "wrap" }}>
                      <div style={{
                        fontFamily: "Space Grotesk,sans-serif", fontSize: 10, fontWeight: 600,
                        color: "#4F36F5", letterSpacing: "0.1em",
                      }}>
                        PASO {s.n}
                      </div>
                      {/* Result badge */}
                      <div style={{
                        fontFamily: "Inter,sans-serif", fontSize: 11, fontWeight: 500,
                        color: "#16a34a", background: "rgba(22,163,74,0.08)",
                        border: "1px solid rgba(22,163,74,0.15)",
                        padding: "2px 8px", borderRadius: 100,
                      }}>
                        ✓ {s.result}
                      </div>
                    </div>
                    <h3 style={{ fontFamily: "Space Grotesk,sans-serif", fontSize: 18, fontWeight: 700, color: "#030712", marginBottom: 5 }}>
                      {s.title}
                    </h3>
                    <p style={{ fontFamily: "Inter,sans-serif", fontSize: 14, color: "#6B7280", lineHeight: 1.65, margin: 0 }}>
                      {s.desc}
                    </p>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div style={{ textAlign: "center", marginTop: 56, paddingTop: 40, borderTop: "1px solid #F3F4F6" }}>
          <p style={{ fontFamily: "Inter,sans-serif", fontSize: 14.5, color: "#6B7280", marginBottom: 18 }}>
            La primera cita puede estar agendada antes de que termines de leer esta página.
          </p>
          <a
            href={WA.demo} target="_blank" rel="noopener noreferrer"
            className="az-btn-wa"
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "#25D366", color: "white",
              padding: "13px 24px", borderRadius: 11,
              fontFamily: "Space Grotesk,sans-serif", fontWeight: 600, fontSize: 15,
              textDecoration: "none",
              boxShadow: "0 4px 14px rgba(37,211,102,0.28)",
            }}
          >
            <WAIcon size={17}/>
            Ver el asistente en acción
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────
   DEMO SECTION
───────────────────────────────────────────────────── */
function Demo() {
  const [playing, setPlaying] = useState(false);

  // Replace VIDEO_ID with real YouTube or Loom video ID
  // Example YouTube: "dQw4w9WgXcQ"  |  Loom: full URL embed
  const VIDEO_EMBED_URL = "https://www.youtube.com/embed/9BUdy-Njb1U?autoplay=1&rel=0&modestbranding=1";
  const VIDEO_THUMB = "https://img.youtube.com/vi/9BUdy-Njb1U/maxresdefault.jpg";

  return (
    <section id="az-demo" style={{ background: "var(--az-bg-alt)", padding: "96px 24px", position: "relative", overflow: "hidden" }}>
      <VioletHalo top="60%" left="15%" size={500} opacity={0.04}/>
      <CircuitBg uid="demo" opacity={0.034}/>
      <div style={{ maxWidth: 900, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          {/* Eyebrow */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            background: "rgba(79,54,245,0.07)", border: "1px solid rgba(79,54,245,0.15)",
            borderRadius: 100, padding: "5px 12px", marginBottom: 18,
          }}>
            <span style={{ fontSize: 12 }}>▶️</span>
            <span style={{ fontFamily: "Inter,sans-serif", fontSize: 12, fontWeight: 500, color: "#4F36F5" }}>
              Demostración real del sistema
            </span>
          </div>

          <h2 style={{
            fontFamily: "Space Grotesk,sans-serif",
            fontSize: "clamp(26px, 3vw, 42px)",
            fontWeight: 700, color: "#030712", letterSpacing: "-0.025em", marginBottom: 14,
          }}>
            Mira cómo una clínica llena su agenda sin mover un dedo.
          </h2>
          <p style={{ fontFamily: "Inter,sans-serif", fontSize: 16, color: "#6B7280", lineHeight: 1.65, maxWidth: 480, margin: "0 auto" }}>
            Este es el sistema real. No una simulación. Así convierte Azynt un mensaje en una cita confirmada.
          </p>
        </div>

        {/* Phone mockup + video side by side on desktop */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          gap: 32,
          alignItems: "center",
        }}>
          {/* Video player — real embed with lazy loading */}
          <div className="az-video-wrapper" style={{ width: "100%", maxWidth: 840 }}>
            {!playing ? (
              /* Thumbnail + play button overlay */
              <div
                onClick={() => setPlaying(true)}
                style={{
                  position: "relative", width: "100%", aspectRatio: "16/9",
                  background: "#030712", borderRadius: 20, overflow: "hidden",
                  cursor: "pointer",
                  boxShadow: "0 32px 64px rgba(0,0,0,0.2), 0 8px 24px rgba(79,54,245,0.12)",
                }}
              >
                {/* Thumbnail attempt (replace VIDEO_ID) */}
                <img
                  src={VIDEO_THUMB}
                  alt="Demo de Azynt"
                  loading="lazy"
                  onError={e => { e.target.style.display = "none"; }}
                  style={{
                    width: "100%", height: "100%", objectFit: "cover",
                    position: "absolute", inset: 0, opacity: 0.7,
                  }}
                />

                {/* Grid texture behind video */}
                <div style={{
                  position: "absolute", inset: 0,
                  backgroundImage: "linear-gradient(rgba(79,54,245,0.05) 1px,transparent 1px), linear-gradient(90deg,rgba(79,54,245,0.05) 1px,transparent 1px)",
                  backgroundSize: "48px 48px", opacity: 0.7,
                  pointerEvents: "none",
                }}/>

                {/* Center glow */}
                <div style={{
                  position: "absolute", top: "50%", left: "50%",
                  width: 500, height: 400,
                  background: "radial-gradient(circle, rgba(79,54,245,0.12) 0%, transparent 62%)",
                  transform: "translate(-50%,-50%)", pointerEvents: "none",
                }}/>

                {/* Play button */}
                <div className="az-play-btn" style={{
                  position: "absolute", top: "50%", left: "50%",
                  transform: "translate(-50%,-50%)",
                  width: 80, height: 80, borderRadius: "50%",
                  background: "rgba(255,255,255,0.12)",
                  border: "1.5px solid rgba(255,255,255,0.22)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  backdropFilter: "blur(8px)",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
                }}>
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"/></svg>
                </div>

                {/* Bottom info overlay */}
                <div style={{
                  position: "absolute", bottom: 0, left: 0, right: 0,
                  background: "linear-gradient(to top, rgba(0,0,0,0.72) 0%, transparent 100%)",
                  padding: "32px 24px 20px",
                  display: "flex", alignItems: "flex-end", justifyContent: "space-between",
                }}>
                  <div>
                    <div style={{ fontFamily: "Space Grotesk,sans-serif", color: "white", fontWeight: 600, fontSize: 14 }}>
                      Azynt en acción — Demo real
                    </div>
                    <div style={{ fontFamily: "Inter,sans-serif", color: "rgba(255,255,255,0.55)", fontSize: 12, marginTop: 2 }}>
                      De mensaje a cita confirmada en menos de 60 segundos
                    </div>
                  </div>
                  <div style={{
                    display: "flex", alignItems: "center", gap: 6,
                    background: "rgba(255,255,255,0.1)", borderRadius: 6, padding: "4px 10px",
                  }}>
                    <span style={{ fontSize: 10 }}>▶</span>
                    <span style={{ fontFamily: "Inter,sans-serif", color: "rgba(255,255,255,0.7)", fontSize: 12 }}>Ver demo</span>
                  </div>
                </div>
              </div>
            ) : (
              /* Actual iframe — lazy loaded on click */
              <div style={{ position: "relative", width: "100%", aspectRatio: "16/9", borderRadius: 20, overflow: "hidden", boxShadow: "0 32px 64px rgba(0,0,0,0.2)" }}>
                <iframe
                  src={VIDEO_EMBED_URL}
                  title="Demo Azynt"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: "none" }}
                />
              </div>
            )}
          </div>

          {/* Trust chips under video */}
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            {[
              { icon: "🔒", text: "Sin instalar apps" },
              { icon: "⚡", text: "Activo en menos de 48h" },
              { icon: "🤖", text: "IA entrenada para tu clínica" },
            ].map(t => (
              <div key={t.text} style={{
                display: "flex", alignItems: "center", gap: 6,
                background: "var(--az-bg-card)", border: "1px solid rgba(0,0,0,0.06)",
                borderRadius: 8, padding: "7px 14px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
              }}>
                <span style={{ fontSize: 13 }}>{t.icon}</span>
                <span style={{ fontFamily: "Inter,sans-serif", fontSize: 12.5, color: "#374151", fontWeight: 500 }}>{t.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: 40 }}>
          <a
            href={WA.verDemo} target="_blank" rel="noopener noreferrer"
            className="az-btn-wa"
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "#25D366", color: "white",
              padding: "15px 30px", borderRadius: 12,
              fontFamily: "Space Grotesk,sans-serif", fontWeight: 700, fontSize: 16,
              textDecoration: "none",
              boxShadow: "0 4px 20px rgba(37,211,102,0.32)",
            }}
          >
            <WAIcon size={18}/>
            Quiero una demostración personalizada
          </a>
          <p style={{ fontFamily: "Inter,sans-serif", fontSize: 12, color: "#9CA3AF", marginTop: 10 }}>
            Sin compromiso · Respuesta en minutos
          </p>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────
   BENEFITS
───────────────────────────────────────────────────── */
const BENEFITS = [
  {
    emoji: "🕐",
    title: "Tu clínica nunca cierra para los pacientes",
    desc:  "El asistente trabaja de noche, en feriados, en Navidad. Cada mensaje recibe respuesta inmediata, sin excepción.",
  },
  {
    emoji: "📈",
    title: "Más citas. Menos oportunidades perdidas",
    desc:  "Cada mensaje respondido a tiempo es una cita potencial. Azynt convierte conversaciones en pacientes confirmados.",
  },
  {
    emoji: "💼",
    title: "Tu equipo enfocado en lo que importa",
    desc:  "Libera a tu recepción de responder las mismas preguntas una y otra vez. Que se enfoquen en el paciente frente a ellos.",
  },
];

function Benefits() {
  return (
    <section style={{ background: "var(--az-bg-base)", padding: "96px 24px", position: "relative", overflow: "hidden" }}>
      <VioletHalo top="50%" left="85%" size={550} opacity={0.042}/>
      <CircuitBg uid="benefits" opacity={0.030}/>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <h2 style={{
            fontFamily: "Space Grotesk,sans-serif",
            fontSize: "clamp(26px, 3vw, 42px)",
            fontWeight: 700, color: "#030712", letterSpacing: "-0.025em",
          }}>
            Tu agenda llena. Tu equipo libre. Tus pacientes felices.
          </h2>
          <p style={{ fontFamily: "Inter,sans-serif", fontSize: 16, color: "#6B7280", marginTop: 14, maxWidth: 440, margin: "14px auto 0" }}>
            Azynt hace en segundos lo que a tu recepción le toma horas.
          </p>
        </div>

        {/* Stats strip */}
        <div className="az-proof-bar" style={{ marginBottom: 52 }}>
          {[
            { num: "24/7",   label: "Disponibilidad sin interrupciones" },
            { num: "< 5s",   label: "Tiempo de respuesta promedio" },
            { num: "0",      label: "Citas perdidas por no responder" },
            { num: "100%",   label: "Mensajes atendidos" },
          ].map(s => (
            <div key={s.num} className="az-stat-item" style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "Space Grotesk,sans-serif", fontSize: "clamp(28px,3.5vw,40px)", fontWeight: 700, color: "#4F36F5", letterSpacing: "-0.03em", lineHeight: 1 }}>
                {s.num}
              </div>
              <div style={{ fontFamily: "Inter,sans-serif", fontSize: 12.5, color: "#9CA3AF", marginTop: 5 }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div className="az-grid-3">
          {BENEFITS.map(b => (
            <div key={b.title} className="az-benefit-card" style={{
              background: "var(--az-bg-card)",
              border: "1px solid rgba(0,0,0,0.06)",
              borderRadius: 20,
              padding: "32px 28px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.035)",
            }}>
              <div style={{ fontSize: 32, marginBottom: 20 }}>{b.emoji}</div>
              <h3 style={{ fontFamily: "Space Grotesk,sans-serif", fontSize: 18, fontWeight: 700, color: "#030712", marginBottom: 10, lineHeight: 1.25 }}>{b.title}</h3>
              <p style={{ fontFamily: "Inter,sans-serif", fontSize: 14.5, color: "#6B7280", lineHeight: 1.65, margin: 0 }}>{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────
   FINAL CTA
───────────────────────────────────────────────────── */
function FinalCTA() {
  return (
    <section style={{ background: "var(--az-bg-alt)", padding: "96px 24px", position: "relative", overflow: "hidden" }}>
      <VioletHalo top="50%" left="50%" size={700} opacity={0.045}/>
      <CircuitBg uid="cta" opacity={0.034}/>
      <div style={{ maxWidth: 680, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{
          background: "var(--az-bg-card)", borderRadius: 24,
          padding: "clamp(32px,5vw,56px) clamp(24px,5vw,48px)",
          boxShadow: "0 16px 48px rgba(0,0,0,0.07), 0 4px 16px rgba(79,54,245,0.06)",
          textAlign: "center", position: "relative", overflow: "hidden",
          border: "1px solid rgba(79,54,245,0.07)",
        }}>
          {/* Top accent line */}
          <div style={{
            position: "absolute", top: 0, left: "50%",
            transform: "translateX(-50%)",
            width: "58%", height: 3,
            background: "linear-gradient(90deg, transparent, #4F36F5, transparent)",
          }}/>

          <div style={{ fontSize: 40, marginBottom: 18 }}>🦷</div>
          <h2 style={{
            fontFamily: "Space Grotesk,sans-serif",
            fontSize: "clamp(22px, 2.8vw, 34px)",
            fontWeight: 700, color: "#030712", letterSpacing: "-0.02em", marginBottom: 14,
          }}>
            ¿Cuántos pacientes perdiste esta semana por no responder a tiempo?
          </h2>
          <p style={{
            fontFamily: "Inter,sans-serif", fontSize: 15.5, color: "#6B7280",
            lineHeight: 1.72, maxWidth: 460, margin: "0 auto 28px",
          }}>
            Cada día sin Azynt es un día regalándole pacientes a tu competencia. Cuéntanos cuál es tu mayor problema y te mostramos la solución en cuestión de minutos.
          </p>

          {/* Urgency chip */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            background: "rgba(37,211,102,0.08)", border: "1px solid rgba(37,211,102,0.2)",
            borderRadius: 100, padding: "5px 12px", marginBottom: 22,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#25D366", display: "inline-block" }}/>
            <span style={{ fontFamily: "Inter,sans-serif", fontSize: 12, color: "#15803d", fontWeight: 500 }}>
              Respondemos en menos de 24 horas
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <a
              href={WA.auto} target="_blank" rel="noopener noreferrer"
              className="az-btn-wa"
              style={{
                display: "inline-flex", alignItems: "center", gap: 10,
                background: "#25D366", color: "white",
                padding: "18px 36px", borderRadius: 14,
                fontFamily: "Space Grotesk,sans-serif", fontWeight: 700, fontSize: 17,
                textDecoration: "none",
                boxShadow: "0 8px 24px rgba(37,211,102,0.32)",
                width: "100%", maxWidth: 360, justifyContent: "center",
              }}
            >
              <WAIcon size={21}/>
              Hablar con un especialista ahora
            </a>
            <a
              href={WA.demo} target="_blank" rel="noopener noreferrer"
              className="az-btn-ghost"
              style={{
                display: "inline-flex", alignItems: "center", gap: 7,
                background: "transparent", color: "#4F36F5",
                border: "1.5px solid rgba(79,54,245,0.3)",
                padding: "13px 24px", borderRadius: 12,
                fontFamily: "Space Grotesk,sans-serif", fontWeight: 600, fontSize: 14.5,
                textDecoration: "none",
                width: "100%", maxWidth: 360, justifyContent: "center",
              }}
            >
              <WAIcon size={15}/>
              Solicitar una demo gratis
            </a>
          </div>
          <p style={{ fontFamily: "Inter,sans-serif", fontSize: 11.5, color: "#9CA3AF", marginTop: 16 }}>
            Sin contratos ni pagos anticipados · Activo en menos de 48h
          </p>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────
   FOOTER
───────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer style={{ background: "#030712", padding: "56px 24px", position: "relative", overflow: "hidden" }}>
      <CircuitBg uid="footer" opacity={0.052}/>
      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <AzyntLogo invert/>
            <div>
              <div style={{ fontFamily: "Space Grotesk,sans-serif", fontWeight: 700, fontSize: 18, color: "white", lineHeight: 1 }}>AZYNT</div>
              <div style={{ fontFamily: "Inter,sans-serif", fontSize: 10, color: "rgba(255,255,255,0.38)", marginTop: 2 }}>Más citas. Menos pérdidas.</div>
            </div>
          </div>
          <p style={{ fontFamily: "Inter,sans-serif", fontSize: 13.5, color: "rgba(255,255,255,0.42)", textAlign: "center", maxWidth: 480, lineHeight: 1.62, margin: 0 }}>
            Azynt · Asistente inteligente de WhatsApp para clínicas dentales y estéticas en Costa Rica.
          </p>
          <div style={{ width: "100%", height: 1, background: "rgba(255,255,255,0.07)" }}/>
          <div style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap", justifyContent: "center" }}>
            <a href="/privacidad" style={{ fontFamily: "Inter,sans-serif", fontSize: 12, color: "rgba(255,255,255,0.45)", textDecoration: "none" }}>Política de Privacidad</a>
            <span style={{ color: "rgba(255,255,255,0.15)", fontSize: 12 }}>·</span>
            <p style={{ fontFamily: "Inter,sans-serif", fontSize: 12, color: "rgba(255,255,255,0.22)", textAlign: "center", margin: 0 }}>
              © 2026 Azynt. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────────────────
   FLOATING WHATSAPP BUTTON
───────────────────────────────────────────────────── */
function FloatingWA() {
  return (
    <a
      href={WA.web}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hablar con Azynt por WhatsApp"
      className="az-float-wa"
      style={{
        position: "fixed", bottom: 28, right: 28,
        width: 58, height: 58, borderRadius: "50%",
        background: "#25D366",
        display: "flex", alignItems: "center", justifyContent: "center",
        color: "white", textDecoration: "none", zIndex: 200,
      }}
    >
      <WAIcon size={28}/>
    </a>
  );
}

/* ─────────────────────────────────────────────────────
   ROOT COMPONENT
───────────────────────────────────────────────────── */
export default function AzyntLanding() {
  return (
    <>
      <style>{CSS}</style>
      <div style={{ background: "var(--az-bg-base)", color: "#030712" }}>
        <Navbar/>
        <main>
          <Hero/>
          <SectionDivider/>
          <Problem/>
          <SectionDivider/>
          <HowItWorks/>
          <SectionDivider/>
          <Demo/>
          <SectionDivider/>
          <Benefits/>
          <SectionDivider/>
          <FinalCTA/>
        </main>
        <Footer/>
        <FloatingWA/>
      </div>
    </>
  );
}