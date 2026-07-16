"use client";
import { useEffect, useRef, useState } from "react";

const BARS = [
  { label: "Mensaje claro", w: 28 },
  { label: "Audiencia conectada", w: 31 },
  { label: "Conversión efectiva", w: 22 },
];

const PROBLEMS = [
  { title: "Mensaje difuso", desc: "Sin diferenciación real en el mercado" },
  { title: "Audiencia desconectada", desc: "No se identifica correctamente" },
  { title: "Fortalezas sin resultados", desc: "Las ventajas no se convierten en ventas" },
];

const CITIES = [
  { cx: 126, cy: 83, r: 4, delay: 0 },
  { cx: 108, cy: 117, r: 3, delay: 0.4 },
  { cx: 100, cy: 165, r: 3.5, delay: 0.7 },
  { cx: 243, cy: 218, r: 5.5, delay: 1.0 },
  { cx: 176, cy: 288, r: 5, delay: 1.3 },
  { cx: 103, cy: 288, r: 3.5, delay: 1.6 },
  { cx: 233, cy: 188, r: 3, delay: 0.85 },
];

const RING_ORDER = ["top", "right", "bottom", "left"];

const CYCLE = [
  {
    label: "Mensaje difuso",
    desc: "Sin claridad en lo que se comunica, la marca se vuelve intercambiable frente a cualquier otra.",
    border: "#fca5a5",
    icon: (
      <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="#b91c1c" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 3h6v6M14 10l7-7M9 21H3v-6M10 14l-7 7" />
      </svg>
    ),
  },
  {
    label: "Audiencia perdida",
    desc: "El mensaje no llega a quien decide, y el tiempo invertido no se traduce en atención real.",
    border: "#fca5a5",
    icon: (
      <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="#b91c1c" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v4l3 3" />
      </svg>
    ),
  },
  {
    label: "Sin conversión",
    desc: "Las fortalezas existen, pero nunca se traducen en resultados medibles para el negocio.",
    border: "#f87171",
    icon: (
      <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="#b91c1c" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3l18 18M10.5 10.5a3 3 0 013 3M6.5 6.5a9 9 0 0111 11" />
      </svg>
    ),
  },
  {
    label: "Oportunidad perdida",
    desc: "El mercado sigue creciendo mientras la visibilidad de la marca se queda exactamente igual.",
    border: "#ef4444",
    highlight: true,
    icon: (
      <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="#b91c1c" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
  },
];

function useInView(ref) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref]);
  return visible;
}

function Counter({ target, run }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!run) return;
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 1400, 1);
      setVal(Math.round(p * p * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [run, target]);
  return <>{val}%</>;
}

const CSS = `
.fe-section{
  --ink:#0f172a;
  --muted:#475569;
  --sub:#64748b;
  --line:#e2e8f0;
  --brand:#b91c1c;
  --brand-dark:#991b1b;
  --brand-soft:#fef2f2;
  --brand-border:#fecaca;
  width:100%;
  box-sizing:border-box;
  font-family:inherit;
  padding:3.5rem 2.5rem;
  position:relative;
  overflow:hidden;
}
.fe-section *{ box-sizing:border-box; }
.fe-bg{
  content:"";
  position:absolute;
  inset:0;
  background:radial-gradient(60% 55% at 88% 0%, rgba(185,28,28,0.06), transparent 70%);
  pointer-events:none;
}
.fe-container{ position:relative; max-width:90%; margin:0 auto; }

.fe-eyebrow-row{ display:flex; align-items:center; gap:10px; margin-bottom:20px; }
.fe-eyebrow-line{ display:block; width:28px; height:2px; background:var(--brand); flex-shrink:0; transform-origin:left; }
.fe-eyebrow-text{ font-size:11px; font-weight:700; letter-spacing:.15em; text-transform:uppercase; color:var(--brand); }

.fe-headline{ font-size:clamp(1.7rem,3.4vw,2.9rem); font-weight:800; line-height:1.08; letter-spacing:-0.01em; margin:0 0 1rem; color:var(--ink); text-transform:uppercase; }
.fe-body{ font-size:1rem; line-height:1.75; color:var(--muted); max-width:560px; margin:0 0 2.75rem; }

.fe-row1{ display:grid; grid-template-columns:1.05fr .95fr 1fr; gap:1.25rem; margin-bottom:1.25rem; align-items:stretch; }
@media (max-width:1040px){
  .fe-row1{ grid-template-columns:1fr 1fr; }
  .fe-card-stat{ grid-column:1 / -1; }
}
@media (max-width:640px){
  .fe-row1{ grid-template-columns:1fr; }
  .fe-card-stat{ grid-column:auto; }
}

.fe-card{
  border:1px solid var(--line);
  border-radius:18px;
  padding:28px;
  position:relative;
  overflow:hidden;
  background:#fff;
  transition:transform .35s ease, box-shadow .35s ease, border-color .35s ease;
}
.fe-card:hover{ transform:translateY(-5px); box-shadow:0 20px 44px -22px rgba(15,23,42,.2); border-color:#f3caca; }

.fe-accent{ position:absolute; top:0; left:0; right:0; height:3px; background:var(--brand); transform-origin:left; }

/* stat card */
.fe-ghost-num{ position:absolute; top:-14px; right:-4px; font-size:6.5rem; font-weight:800; color:rgba(185,28,28,.06); line-height:1; letter-spacing:-.04em; pointer-events:none; user-select:none; }
.fe-stat-head{ display:flex; align-items:flex-start; gap:14px; margin-bottom:24px; position:relative; z-index:1; }
.fe-stat-icon{ width:44px; height:44px; border-radius:11px; background:var(--brand-soft); display:flex; align-items:center; justify-content:center; flex-shrink:0; }
.fe-stat-value{ font-size:3rem; font-weight:800; color:var(--brand); line-height:1; font-variant-numeric:tabular-nums; }
.fe-stat-caption{ font-size:12px; color:var(--sub); margin-top:4px; line-height:1.4; max-width:220px; }
.fe-divider{ height:1px; background:#f1f5f9; margin-bottom:20px; position:relative; z-index:1; }
.fe-bars{ display:flex; flex-direction:column; gap:11px; margin-bottom:20px; position:relative; z-index:1; }
.fe-bar-label{ display:flex; justify-content:space-between; font-size:12px; color:#94a3b8; margin-bottom:4px; }
.fe-bar-track{ height:5px; border-radius:3px; background:#f1f5f9; overflow:hidden; }
.fe-bar-fill{ height:100%; border-radius:3px; background:var(--brand); }
.fe-tags{ display:flex; flex-wrap:wrap; gap:6px; position:relative; z-index:1; }
.fe-tag{ font-size:11px; font-weight:600; padding:4px 10px; border-radius:99px; background:var(--brand-soft); color:var(--brand-dark); border:1px solid var(--brand-border); }
.fe-pulse{ position:absolute; bottom:14px; right:14px; display:inline-flex; }
.fe-pulse-ring{ position:absolute; width:9px; height:9px; border-radius:50%; background:var(--brand); opacity:.5; animation:fePing 1.6s cubic-bezier(0,0,.2,1) infinite; }
.fe-pulse-dot{ width:9px; height:9px; border-radius:50%; background:var(--brand); display:block; }

/* map card */
.fe-map-head{ display:flex; align-items:center; justify-content:space-between; margin-bottom:16px; }
.fe-label-caps{ font-size:11px; font-weight:700; letter-spacing:.1em; text-transform:uppercase; color:#94a3b8; }
.fe-badge{ font-size:11px; font-weight:700; padding:3px 9px; border-radius:6px; background:var(--brand-soft); color:var(--brand-dark); border:1px solid var(--brand-border); }
.fe-map-wrap{ position:relative; display:flex; justify-content:center; }
.fe-map-dots{ position:absolute; inset:8px; background-image:radial-gradient(circle,#eef2f7 1.5px,transparent 1.5px); background-size:16px 16px; border-radius:12px; opacity:.8; }
.fe-map-svg{ position:relative; z-index:1; width:100%; max-width:250px; height:auto; }

/* problems card */
.fe-problems{ display:flex; flex-direction:column; gap:10px; margin-bottom:20px; }
.fe-problem-item{ display:flex; align-items:flex-start; gap:10px; padding:12px; border-radius:10px; background:var(--brand-soft); border:1px solid var(--brand-border); }
.fe-problem-icon{ width:20px; height:20px; border-radius:5px; background:var(--brand); display:flex; align-items:center; justify-content:center; flex-shrink:0; margin-top:1px; }
.fe-problem-title{ font-size:13px; font-weight:600; color:var(--brand-dark); margin-bottom:2px; }
.fe-problem-desc{ font-size:12px; color:var(--brand); line-height:1.4; }
.fe-mini-stats{ margin-top:auto; display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.fe-mini-stat{ padding:12px; border-radius:10px; background:#f8fafc; border:1px solid var(--line); }
.fe-mini-stat-label{ font-size:11px; color:#94a3b8; margin-bottom:3px; }
.fe-mini-stat-value{ font-size:1.5rem; font-weight:800; color:var(--ink); line-height:1; }

/* row 2 - cycle */
.fe-row2{ padding:32px; }
.fe-cycle-sub{ font-size:13px; color:var(--sub); max-width:560px; margin:6px 0 28px; line-height:1.6; }
.fe-cycle-grid{ display:grid; grid-template-columns:minmax(220px,300px) 1fr; gap:2.5rem; align-items:center; }
@media (max-width:860px){
  .fe-cycle-grid{ grid-template-columns:1fr; justify-items:center; gap:2rem; }
}

.fe-cycle-ring{ position:relative; width:100%; aspect-ratio:1/1; max-width:280px; margin:0 auto; }
.fe-cycle-guide{ position:absolute; inset:6%; border:1.5px dashed var(--brand-border); border-radius:50%; }
.fe-cycle-orbit{ position:absolute; inset:0; animation:feOrbit 9s linear infinite; }
.fe-cycle-marker{
  position:absolute; top:6%; left:50%; width:0; height:0;
  border-top:6px solid transparent; border-bottom:6px solid transparent; border-left:11px solid var(--brand);
  transform:translate(-50%,-50%) rotate(90deg);
  filter:drop-shadow(0 0 5px rgba(185,28,28,.5));
}
.fe-cycle-center{ position:absolute; inset:0; display:flex; align-items:center; justify-content:center; flex-direction:column; gap:2px; text-align:center; }
.fe-cycle-center-dot{ width:7px; height:7px; border-radius:50%; background:var(--brand); margin-bottom:5px; animation:fePulseSoft 2.2s ease-in-out infinite; }
.fe-cycle-center-text{ font-size:9.5px; font-weight:700; letter-spacing:.14em; text-transform:uppercase; color:var(--brand-dark); }
.fe-cycle-center-sub{ font-size:9px; color:#94a3b8; margin-top:1px; }

.fe-cycle-node{ position:absolute; display:flex; align-items:center; gap:8px; }
.fe-cycle-node-icon{ width:38px; height:38px; border-radius:10px; background:var(--brand-soft); border:1.5px solid var(--brand-border); display:flex; align-items:center; justify-content:center; flex-shrink:0; }
.fe-cycle-node-label{ font-size:10.5px; font-weight:700; color:var(--ink); line-height:1.25; max-width:74px; }
.fe-cycle-node.pos-top{ top:6%; left:50%; transform:translate(-50%,-50%); flex-direction:column; text-align:center; }
.fe-cycle-node.pos-bottom{ top:94%; left:50%; transform:translate(-50%,-50%); flex-direction:column-reverse; text-align:center; }
.fe-cycle-node.pos-right{ top:50%; left:94%; transform:translate(-100%,-50%); flex-direction:row-reverse; text-align:right; }
.fe-cycle-node.pos-left{ top:50%; left:6%; transform:translate(0,-50%); flex-direction:row; text-align:left; }

.fe-cycle-legend{ display:flex; flex-direction:column; }
.fe-legend-item{ display:flex; gap:14px; padding:14px 0; }
.fe-legend-item + .fe-legend-item{ border-top:1px solid #f1f5f9; }
.fe-legend-icon{ width:34px; height:34px; border-radius:9px; background:var(--brand-soft); border:1.5px solid var(--brand-border); display:flex; align-items:center; justify-content:center; flex-shrink:0; }
.fe-legend-title{ font-size:14px; font-weight:700; color:var(--ink); margin-bottom:2px; }
.fe-legend-title.is-final{ color:var(--brand); }
.fe-legend-desc{ font-size:13px; color:var(--sub); line-height:1.5; }
.fe-legend-repeat{ display:flex; align-items:center; gap:8px; margin-top:6px; padding-top:14px; border-top:1px dashed var(--brand-border); font-size:11.5px; font-weight:700; letter-spacing:.05em; text-transform:uppercase; color:var(--brand); }

@keyframes fePing{ 75%,100%{ transform:scale(2.4); opacity:0; } }
@keyframes feAccentIn{ from{ transform:scaleX(0);} to{ transform:scaleX(1);} }
@keyframes fePingCity{ 0%,100%{ transform:scale(1); opacity:.12; } 50%{ transform:scale(2.4); opacity:0; } }
@keyframes feOrbit{ from{ transform:rotate(0deg);} to{ transform:rotate(360deg);} }
@keyframes fePulseSoft{ 0%,100%{ opacity:1; transform:scale(1);} 50%{ opacity:.4; transform:scale(1.35);} }

@media (prefers-reduced-motion: reduce){
  .fe-cycle-orbit{ animation:none; }
  .fe-cycle-center-dot{ animation:none; }
  .fe-pulse-ring{ animation:none; }
  .fe-card{ transition:none; }
  .fe-card:hover{ transform:none; }
}

@media (max-width:640px){
  .fe-section{ padding:2.75rem 1.25rem; }
  .fe-row2{ padding:22px; }
}
`;

export default function ProblemaSection() {
  const sectionRef = useRef(null);
  const visible = useInView(sectionRef);

  const fu = (delay = 0) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? "none" : "translateY(20px)",
    transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
  });

  const fade = (delay = 0) => ({
    opacity: visible ? 1 : 0,
    transition: `opacity 0.6s ease ${delay}s`,
  });

  const card = (delay = 0) => fu(delay);

  const accentBar = (delay = 0) => ({
    animation: visible ? `feAccentIn 0.7s ${delay}s ease both` : "none",
    transform: visible ? "scaleX(1)" : "scaleX(0)",
  });

  return (
    <section className="fe-section">
      <style>{CSS}</style>
      <div className="fe-bg" />
      <div className="fe-container" ref={sectionRef}>
        {/* Eyebrow */}
        <div className="fe-eyebrow-row" style={fu(0.05)}>
          <span
            className="fe-eyebrow-line"
            style={{ animation: visible ? "feAccentIn 0.5s 0.1s ease both" : "none", transform: visible ? "scaleX(1)" : "scaleX(0)" }}
          />
          <span className="fe-eyebrow-text">El problema</span>
        </div>

        {/* Headline */}
        <h2 className="fe-headline" style={fu(0.1)}>
          Muchas organizaciones tienen un gran producto,{" "}
          <br />
          <span style={{ color: "#b91c1c" }}>pero nadie habla de ellas</span>
        </h2>

        {/* Body */}
        <p className="fe-body" style={fu(0.18)}>
          No conectan con su audiencia, no convierten sus fortalezas en resultados
          y su mensaje se pierde entre tanto ruido.
        </p>

        {/* Fila 1 */}
        <div className="fe-row1">
          {/* Card A: Stat + Barras */}
          <div className="fe-card fe-card-stat" style={card(0.22)}>
            <div className="fe-accent" style={accentBar(0.3)} />
            <span className="fe-ghost-num" aria-hidden="true">70</span>
            <div className="fe-stat-head">
              <div className="fe-stat-icon">
                <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="#b91c1c" strokeWidth={1.5} strokeLinecap="round">
                  <circle cx="9" cy="7" r="4" />
                  <path d="M3 21v-2a4 4 0 014-4h4a4 4 0 014 4v2" />
                  <circle cx="19" cy="7" r="2" />
                  <path d="M21 21v-1a2 2 0 00-2-2h-1" />
                </svg>
              </div>
              <div>
                <div className="fe-stat-value">
                  <Counter target={70} run={visible} />
                </div>
                <div className="fe-stat-caption">de empresas latinoamericanas con fallas en su comunicación</div>
              </div>
            </div>
            <div className="fe-divider" />
            <div className="fe-bars">
              {BARS.map((b, i) => (
                <div key={b.label}>
                  <div className="fe-bar-label">
                    <span>{b.label}</span>
                    <span>{b.w}%</span>
                  </div>
                  <div className="fe-bar-track">
                    <div
                      className="fe-bar-fill"
                      style={{
                        width: visible ? b.w + "%" : "0%",
                        transition: `width 0.9s cubic-bezier(0.4,0,0.2,1) ${0.4 + i * 0.12}s`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="fe-tags">
              {["Comunicación", "Latam", "Empresas"].map((tag) => (
                <span key={tag} className="fe-tag">{tag}</span>
              ))}
            </div>
            <div className="fe-pulse">
              <span className="fe-pulse-ring" />
              <span className="fe-pulse-dot" />
            </div>
          </div>

          {/* Card B: Mapa */}
          <div className="fe-card" style={card(0.32)}>
            <div className="fe-accent" style={accentBar(0.42)} />
            <div className="fe-map-head">
              <span className="fe-label-caps">Cobertura regional</span>
              <span className="fe-badge">Sudamérica</span>
            </div>
            <div className="fe-map-wrap">
              <div className="fe-map-dots" />
              <svg className="fe-map-svg" viewBox="0 0 360 480">
                <path d="M108,55 L148,50 L163,65 L168,90 L153,105 L133,110 L113,100 L100,85 L102,67Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
                <path d="M153,50 L203,45 L218,55 L213,75 L193,85 L173,90 L163,65Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
                <path d="M218,55 L258,53 L266,70 L248,80 L223,77 L213,75Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
                <path d="M100,100 L133,110 L136,130 L118,135 L98,123Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
                <path d="M98,123 L136,130 L143,160 L138,195 L118,210 L93,200 L80,175 L83,150Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
                <path d="M138,195 L173,190 L180,215 L170,240 L143,245 L133,223Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
                <path d="M173,90 L193,85 L243,85 L278,95 L293,120 L296,160 L283,200 L263,230 L243,250 L223,260 L198,260 L180,245 L170,240 L180,215 L173,190 L138,195 L143,160 L136,130 L153,105 L173,110Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
                <path d="M170,240 L198,235 L203,255 L188,267 L170,263 L163,250Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
                <path d="M198,267 L218,263 L223,280 L206,290 L193,280Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
                <path d="M118,210 L143,245 L163,250 L170,263 L188,267 L193,280 L188,310 L178,350 L163,390 L148,420 L136,435 L128,405 L116,365 L113,325 L116,285 L120,253Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
                <path d="M93,200 L118,210 L120,253 L116,285 L113,325 L110,370 L103,410 L96,432 L88,427 L86,387 L88,347 L90,302 L90,257 L93,228Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
                {CITIES.map((c, i) => (
                  <g key={i}>
                    <circle
                      cx={c.cx}
                      cy={c.cy}
                      r={c.r * 2.2}
                      fill="#b91c1c"
                      style={{ animation: `fePingCity 2s ${c.delay}s cubic-bezier(0,0,.2,1) infinite`, transformOrigin: `${c.cx}px ${c.cy}px` }}
                    />
                    <circle
                      cx={c.cx}
                      cy={c.cy}
                      r={c.r}
                      fill="#b91c1c"
                      style={{ opacity: visible ? 1 : 0, transition: `opacity 0.4s ease ${c.delay + 0.3}s` }}
                    />
                  </g>
                ))}
                <text x="134" y="81" fontSize="9" fill="#64748b" fontFamily="inherit">Bogotá</text>
                <text x="250" y="217" fontSize="9" fill="#64748b" fontFamily="inherit">São Paulo</text>
                <text x="184" y="286" fontSize="9" fill="#64748b" fontFamily="inherit">Bs. Aires</text>
              </svg>
            </div>
          </div>

          {/* Card C: Problemas + mini stats */}
          <div className="fe-card" style={{ ...card(0.42), display: "flex", flexDirection: "column" }}>
            <div className="fe-accent" style={accentBar(0.52)} />
            <div className="fe-label-caps" style={{ marginBottom: 20 }}>Principales barreras</div>
            <div className="fe-problems">
              {PROBLEMS.map((p) => (
                <div key={p.title} className="fe-problem-item">
                  <div className="fe-problem-icon">
                    <svg viewBox="0 0 12 12" width={10} height={10} fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round">
                      <path d="M6 2v3.5M6 8h.01" />
                    </svg>
                  </div>
                  <div>
                    <div className="fe-problem-title">{p.title}</div>
                    <div className="fe-problem-desc">{p.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="fe-mini-stats">
              <div className="fe-mini-stat">
                <div className="fe-mini-stat-label">Países cubiertos</div>
                <div className="fe-mini-stat-value">12+</div>
              </div>
              <div className="fe-mini-stat">
                <div className="fe-mini-stat-label">Años de experiencia</div>
                <div className="fe-mini-stat-value">8+</div>
              </div>
            </div>
          </div>
        </div>

        {/* Fila 2: Ciclo circular */}
        <div className="fe-card fe-row2" style={card(0.52)}>
          <div className="fe-accent" style={accentBar(0.62)} />
          <div className="fe-label-caps">El ciclo que se repite</div>
          <p className="fe-cycle-sub">
            Sin un mensaje claro, cada barrera alimenta a la siguiente: la marca vuelve a perderse
            antes de llegar a la venta — una y otra vez, hasta que algo cambia.
          </p>
          <div className="fe-cycle-grid">
            <div className="fe-cycle-ring">
              <div className="fe-cycle-guide" style={fade(0.85)} />
              <div className="fe-cycle-orbit" style={fade(0.9)}>
                <span className="fe-cycle-marker" />
              </div>
              <div className="fe-cycle-center" style={fade(1.0)}>
                <span className="fe-cycle-center-dot" />
                <span className="fe-cycle-center-text">Se repite</span>
                <span className="fe-cycle-center-sub">sin intervención</span>
              </div>
              {CYCLE.map((step, i) => (
                <div
                  key={step.label}
                  className={`fe-cycle-node pos-${RING_ORDER[i]}`}
                  style={fade(0.55 + i * 0.08)}
                >
                  <div className="fe-cycle-node-icon" style={{ borderColor: step.border }}>
                    {step.icon}
                  </div>
                  <span className="fe-cycle-node-label" style={{ color: step.highlight ? "#b91c1c" : undefined }}>
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
            <div className="fe-cycle-legend">
              {CYCLE.map((step, i) => (
                <div key={step.label} className="fe-legend-item" style={fu(0.5 + i * 0.08)}>
                  <div className="fe-legend-icon" style={{ borderColor: step.border }}>
                    {step.icon}
                  </div>
                  <div>
                    <div className={`fe-legend-title${step.highlight ? " is-final" : ""}`}>{step.label}</div>
                    <div className="fe-legend-desc">{step.desc}</div>
                  </div>
                </div>
              ))}
              <div className="fe-legend-repeat" style={fu(0.85)}>
                <svg viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12a9 9 0 11-3-6.7" />
                  <path d="M21 3v6h-6" />
                </svg>
                Vuelve a empezar
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}