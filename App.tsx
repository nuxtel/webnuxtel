import { useEffect, useState } from "react";
import qrUrl from "container:///mnt/data/src/assets/15bce18d7f854851-img-u7533220010014339043-1.png";
import hexagonUrl from "container:///mnt/data/src/assets/956395d4e05b182e-image_20261130_160652.webp";
import isologoUrl from "container:///mnt/data/src/assets/dc3dc094b1d67bca-img-u7533258875576642444-1.png";
import { ShieldCheck, Wrench, Video, Eye, Laptop, MessageCircle, MapPin, Mail, Globe, ArrowRight, CheckCircle2, Sparkles, MonitorSmartphone, Database, FileCheck2, GraduationCap, Headset, ChevronDown, Clock, Phone } from "lucide-react";

const WA = "https://wa.me/593995602624";
const WA_DEMO = "https://wa.me/593995602624?text=Hola%20NUXTEL%2C%20quiero%20una%20demo%20de%20Odoo";

const services = [
  { icon: Wrench, title: "SOPORTE TI", color: "blue", desc: "Asistencia técnica especializada 24/7 para que tu operación nunca se detenga.", tags: ["Redes", "Software", "Hardware", "Mantenimiento preventivo y correctivo"] },
  { icon: Video, title: "INSTALACIÓN Y MANTENIMIENTO DE VIDEO SEGURIDAD", color: "green", desc: "Sistemas de cámaras IP, CCTV, DVR/NVR con configuración y monitoreo profesional.", tags: ["Cámaras IP", "CCTV", "DVR / NVR", "Monitoreo profesional"] },
  { icon: Eye, title: "VIGILANCIA", color: "blue", desc: "Monitoreo, alarmas y control de accesos. Seguridad 360° para tu empresa y hogar.", tags: ["Monitoreo", "Alarmas", "Control de accesos", "Seguridad 360°"] },
  { icon: Laptop, title: "VENTA DE COMPUTADORAS, REPUESTOS Y ACCESORIOS", color: "green", desc: "Laptops, componentes, periféricos e insumos tecnológicos originales.", tags: ["Laptops", "Componentes", "Periféricos", "Insumos originales"] },
];

const odoo = [
  { icon: MonitorSmartphone, title: "Gestión Administrativa", desc: "CRM, Ventas, Compras, Inventario y Proyectos en una sola plataforma conectada.", points: ["CRM y Ventas", "Compras e Inventario", "Proyectos"] },
  { icon: Database, title: "Contabilidad Integral", desc: "Contabilidad, bancos, conciliación y reportes financieros en tiempo real.", points: ["Bancos", "Conciliación", "Reportes en tiempo real"] },
  { icon: FileCheck2, title: "Facturación Electrónica SRI Ecuador", desc: "Facturas electrónicas autorizadas por el SRI, notas de crédito, retenciones y guías de remisión. 100% legal en Ecuador.", points: ["Facturas autorizadas", "Notas de crédito", "Retenciones y guías"] },
  { icon: GraduationCap, title: "Implementación y Capacitación", desc: "Instalación, configuración personalizada, migración de datos y capacitación para tu equipo.", points: ["Configuración a medida", "Migración de datos", "Capacitación"] },
  { icon: Headset, title: "Soporte y Mantenimiento Odoo", desc: "Acompañamiento continuo, actualizaciones y soporte técnico especializado.", points: ["Acompañamiento continuo", "Actualizaciones", "Soporte especializado"] },
];

const products = ["Laptop HP", "Laptop Dell", "Impresora Epson", "Cámaras Hikvision", "DVR", "UPS Forza", "SSD", "Memoria RAM", "Teclado Logitech", "Mouse", "Router", "Disco Duro"];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    document.title = "Nuxtel integrando tecnología | Soporte TI, Video Seguridad, Vigilancia, Computadoras y Odoo en Quito Ecuador";
    const setMeta = (nameAttr: string, content: string, isProp = false) => {
      const sel = isProp ? `meta[property="${nameAttr}"]` : `meta[name="${nameAttr}"]`;
      let el = document.querySelector(sel) as HTMLMetaElement | null;
      if (!el) { el = document.createElement("meta"); if (isProp) el.setAttribute("property", nameAttr); else el.setAttribute("name", nameAttr); document.head.appendChild(el); }
      el.setAttribute("content", content);
    };
    setMeta("description", "Nuxtel integrando tecnología — NUXTEL en Quito Ecuador: Soporte TI, instalación y mantenimiento de video seguridad, vigilancia, venta de computadoras, repuestos y accesorios, y Odoo contabilidad y facturación electrónica SRI");
    setMeta("keywords", "soporte TI Quito, cámaras de seguridad Quito, video vigilancia Quito, venta computadoras Quito, repuestos computadoras, accesorios tecnológicos, Odoo Ecuador, facturación electrónica SRI, contabilidad Odoo Quito, NUXTEL");
    setMeta("og:title", "Nuxtel integrando tecnología", true);
    setMeta("og:description", "Nuxtel integrando tecnología — Soluciones Tecnológicas Integrales para tu empresa y hogar en Quito, Ecuador.", true);
    let favicon = document.querySelector('link[rel="icon"]') as HTMLLinkElement | null;
    if (!favicon) { favicon = document.createElement("link"); favicon.setAttribute("rel", "icon"); document.head.appendChild(favicon); }
    favicon.setAttribute("href", hexagonUrl);
    favicon.setAttribute("type", "image/png");
    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.textContent = JSON.stringify({"@context":"https://schema.org","@type":"LocalBusiness",name:"NUXTEL",url:"https://todotec.nuxtel.net",telephone:"+593995602624",email:"soporte@nuxtel.net",priceRange:"$$",address:{ "@type":"PostalAddress", streetAddress:"Laureles Oe1-184 y Pasaje Dulcamara", addressLocality:"Quito", addressCountry:"EC" }, openingHours:"Mo-Fr 09:00-18:00"});
    document.head.appendChild(ld);
    return () => { ld.remove(); };
  }, []);

  const sendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hola NUXTEL, soy ${name || "—"}${company ? ` de ${company}` : ""}. ${message || "Quiero información sobre sus servicios."}`;
    window.open(`https://wa.me/593995602624?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setSent(true);
  };

  return (
    <div data-safe-area-inset-root style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }} className="min-h-screen w-full bg-[var(--bg)] text-[var(--ink)] overflow-x-clip">
      {/* Filtro SVG: convierte el blanco del PNG en transparente (clave por luminancia)
          y lo combina con mix-blend-mode: screen para que no se vea ningún cuadro blanco. */}
      <svg aria-hidden="true" focusable="false" style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}>
        <defs>
          <filter id="nuxtel-white-key" colorInterpolationFilters="sRGB" x="0%" y="0%" width="100%" height="100%">
            <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -1 -1 -1 0 2.9" />
          </filter>
        </defs>
      </svg>
      {/* HEADER */}
      <header data-safe-area-sticky-top style={{ top: "var(--safe-area-inset-top)" }} className="sticky z-50 border-b border-white/10 bg-[#050A19]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="#inicio" className="flex min-w-0 items-center gap-2.5 bg-[#050A19]" aria-label="NUXTEL — Ir al inicio">
            <img src={hexagonUrl} alt="NUXTEL — Hexágono" className="block h-10 w-10 shrink-0" style={{ objectFit: "contain", background: "#050A19", borderRadius: 0, display: "block" }} />
            <span className="flex min-w-0 flex-col leading-none">
              <span className="font-display text-lg font-black tracking-[0.14em] text-white sm:text-xl">NUXTEL</span>
              <span className="text-[10px] font-bold tracking-[0.22em] text-[#00FF88]">INTEGRANDO TECNOLOGÍA</span>
            </span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-semibold tracking-wide lg:flex" aria-label="Menú principal">
            <a className="hover:text-[#00D4FF]" href="#inicio">Inicio</a><a className="hover:text-[#00D4FF]" href="#servicios">Servicios</a><a className="hover:text-[#00D4FF]" href="#odoo">Odoo</a><a className="hover:text-[#00D4FF]" href="#productos">Productos</a><a className="hover:text-[#00D4FF]" href="#contacto">Contacto</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href={WA} target="_blank" rel="noopener" className="hidden items-center gap-2 rounded-full bg-[#00FF88] px-4 py-2.5 text-sm font-bold text-[#050A19] shadow-[0_0_22px_rgba(0,255,136,.45)] hover:brightness-110 sm:flex"><MessageCircle size={17} /> WhatsApp</a>
            <button onClick={() => setMenuOpen(!menuOpen)} className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 lg:hidden" aria-label="Abrir menú" aria-expanded={menuOpen}><ChevronDown className={menuOpen ? "rotate-180" : ""} /></button>
          </div>
        </div>
        {menuOpen && <nav className="border-t border-white/10 px-4 py-3 lg:hidden" aria-label="Menú móvil"><div className="grid gap-1 text-base font-semibold">{["Inicio","Servicios","Odoo","Productos","Contacto"].map(x => <a key={x} href={`#${x.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2.5 hover:bg-white/5">{x}</a>)}<a href={WA} target="_blank" rel="noopener" className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#00FF88] px-4 py-3 font-bold text-[#050A19]"><MessageCircle size={18}/> WhatsApp +593 995602624</a></div></nav>}
      </header>

      <main>
        {/* HERO */}
        <section id="inicio" className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <svg className="h-full w-full opacity-35" viewBox="0 0 1200 560" preserveAspectRatio="none"><g fill="none" stroke="#00D4FF" strokeWidth="1"><path className="circuit" d="M0 80 H240 L300 140 H520 M0 220 H180 L240 160 H620 M1200 420 H860 L800 360 H420 M1200 180 H900 L840 240 H620"/><circle cx="300" cy="140" r="5" fill="#00FF88" stroke="none"/><circle cx="800" cy="360" r="5" fill="#00D4FF" stroke="none"/><circle cx="620" cy="220" r="4" fill="#00FF88" stroke="none"/></g></svg>
            <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#00D4FF]/20 blur-[90px]" /><div className="absolute right-0 top-40 h-72 w-72 rounded-full bg-[#00FF88]/15 blur-[90px]" />
          </div>
          <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.15fr_.85fr] lg:items-center lg:py-20">
            <div>
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#00FF88]/40 bg-[#00FF88]/10 px-3 py-1.5 text-xs font-bold tracking-widest text-[#00FF88]"><Sparkles size={14}/> +10 AÑOS DE EXPERIENCIA <span className="text-white/50">•</span> QUITO, ECUADOR</div>
              <div className="relative mt-6" style={{ background: "transparent", padding: 0, marginTop: "1.5rem", marginLeft: 0, marginRight: 0, marginBottom: 0, overflow: "visible", maxWidth: "none" }}>
                <h1 className="relative z-0 font-display text-[clamp(2.1rem,7vw,4.4rem)] font-black leading-[0.98] tracking-tight" style={{ paddingTop: "calc(3.1em + 14px)", overflow: "visible", maxWidth: "none" }}>
                  <span className="relative inline-block" style={{ overflow: "visible", maxWidth: "none" }}>SERVICIOS
                    {/* Isologo anclado a SERVICIOS: su caja mide exactamente lo mismo
                        que la palabra completa, de la S inicial a la O final.
                        Sin clip-path ni recorte: overflow visible en wrapper, h1 y contenedor. */}
                    <span aria-hidden="true" className="block" style={{ position: "absolute", left: 0, bottom: "calc(100% + 14px)", width: "100%", maxWidth: "none", aspectRatio: "1.87", background: "transparent", padding: 0, margin: 0, border: 0, overflow: "visible" }}>
                      <img src={isologoUrl} alt="" className="block h-full w-full" style={{ objectFit: "contain", display: "block", background: "transparent", padding: 0, margin: 0, maxWidth: "none", overflow: "visible", mixBlendMode: "screen", filter: "url(#nuxtel-white-key) drop-shadow(0 0 10px rgba(0,212,255,.35)) drop-shadow(0 0 18px rgba(0,255,136,.18))" }} />
                    </span>
                  </span>
                  <br /><span className="text-gradient">TECNOLÓGICOS</span>
                </h1>
                <span className="sr-only">NUXTEL — Integrando Tecnología</span>
              </div>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#C6D6E4] sm:text-xl">Soluciones Tecnológicas Integrales para tu empresa y hogar en Quito, Ecuador. Soporte, seguridad, equipos y gestión empresarial en un solo aliado.</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href={WA} target="_blank" rel="noopener" className="flex items-center justify-center gap-2 rounded-full bg-[#00FF88] px-6 py-3.5 font-bold text-[#050A19] shadow-[0_0_32px_rgba(0,255,136,.45)] hover:brightness-110"><MessageCircle size={19}/> WhatsApp +593 995602624</a>
                <a href="#servicios" className="flex items-center justify-center gap-2 rounded-full border border-[#00D4FF]/60 bg-[#00D4FF]/10 px-6 py-3.5 font-bold text-white hover:bg-[#00D4FF]/20">Ver Servicios <ArrowRight size={18}/></a>
              </div>
              <div className="mt-8 grid max-w-lg grid-cols-3 gap-3 text-center">
                {[["24/7","Soporte TI"],["360°","Seguridad"],["100%","Legal SRI"]].map(([n,l]) => <div key={l} className="glass rounded-2xl px-2 py-3"><div className="font-display text-lg font-bold text-[#00D4FF]">{n}</div><div className="text-xs font-semibold text-[#9FB3C8]">{l}</div></div>)}
              </div>
            </div>
            <div className="relative">
              <div className="float-y glass relative overflow-hidden rounded-[28px] p-5 shadow-[0_30px_80px_rgba(0,0,0,.45)]">
                <div className="flex items-center justify-between"><span className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]"/><i className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]"/><i className="h-2.5 w-2.5 rounded-full bg-[#28C840]"/></span><span className="text-xs font-bold tracking-widest text-[#00FF88]">● SISTEMA ACTIVO</span></div>
                <div className="mt-5 space-y-3">
                  {[["Cámaras en línea","98%", "#00FF88"],["Red monitoreada","24/7","#00D4FF"],["Facturación SRI","Lista","#00FF88"]].map(([a,b,c]) => <div key={a} className="flex items-center justify-between rounded-xl border border-white/10 bg-black/30 px-4 py-3"><span className="flex items-center gap-2 font-semibold"><ShieldCheck size={18} style={{color:c}}/> {a}</span><b style={{color:c}}>{b}</b></div>)}
                </div>
                <div className="relative mt-5 overflow-hidden rounded-xl border border-[#00D4FF]/30 bg-[#050A19] p-4">
                  <div className="scan-line absolute left-0 h-[2px] w-full bg-[#00FF88] shadow-[0_0_12px_#00FF88]" />
                  <p className="text-xs font-bold tracking-widest text-[#9FB3C8]">MONITOREO • CÁMARA 04 — OFICINA</p>
                  <div className="mt-3 grid grid-cols-3 gap-2">{[1,2,3].map(i => <div key={i} className="grid h-16 place-items-center rounded-lg bg-[#0D1736] text-[#00D4FF]"><Video size={22}/></div>)}</div>
                  <p className="mt-3 text-right text-xs text-[#00FF88]">REC 00:42:18 • QUITO</p>
                </div>
              </div>
              <div className="absolute -bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/10 bg-[#0A122B] px-4 py-2 text-sm font-bold shadow-xl"><ShieldCheck size={16} className="text-[#00FF88]" /> Respuesta rápida en Quito</div>
            </div>
          </div>
          <div className="border-y border-white/10 bg-black/25 py-3 overflow-hidden"><div className="ticker-track flex w-max gap-8 whitespace-nowrap text-sm font-bold tracking-[0.2em] text-[#9FB3C8]">{Array(2).fill(["SOPORTE TI •","VIDEO SEGURIDAD •","VIGILANCIA •","COMPUTADORAS •","ODOO •","FACTURACIÓN SRI •"].join(" ")).map((t,i)=><span key={i}>{t}</span>)}</div></div>
        </section>

        {/* SERVICIOS */}
        <section id="servicios" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-black tracking-[0.3em] text-[#00D4FF]">01 — SERVICIOS</p><h2 className="mt-2 font-display text-[clamp(1.7rem,5vw,2.8rem)] font-black leading-tight">Todo lo que tu empresa <span className="text-gradient">necesita para operar</span></h2></div><p className="max-w-md text-[#9FB3C8]">Cobertura técnica, seguridad y equipamiento con estándares profesionales y atención cercana en Quito.</p></div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => <article key={s.title} className={`neon-card ${s.color} glass rounded-3xl p-5`}>
              <div className={`grid h-12 w-12 place-items-center rounded-2xl ${s.color === "blue" ? "bg-[#00D4FF]/15 text-[#00D4FF]" : "bg-[#00FF88]/15 text-[#00FF88]"}`}><s.icon size={24}/></div>
              <h3 className="mt-4 min-h-[54px] font-display text-[15px] font-bold leading-snug">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#B9CBD9]">{s.desc}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">{s.tags.map(t => <span key={t} className="rounded-full border border-white/12 bg-white/5 px-2.5 py-1 text-xs font-semibold">{t}</span>)}</div>
              <a href={WA} target="_blank" rel="noopener" className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-[#00FF88]">Cotizar servicio <ArrowRight size={15}/></a>
            </article>)}
          </div>
        </section>

        {/* ODOO */}
        <section id="odoo" className="relative overflow-hidden border-y border-[#00FF88]/20 bg-gradient-to-b from-[#07162B] to-[#050A19]">
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div><div className="flex flex-wrap items-center gap-3"><p className="text-xs font-black tracking-[0.3em] text-[#00FF88]">02 — NUEVO</p><span className="rounded-full bg-[#00FF88] px-3 py-1 text-xs font-black text-[#050A19]">NUEVO</span></div>
              <h2 className="mt-3 font-display text-[clamp(1.7rem,5vw,2.9rem)] font-black leading-tight">ODOO — GESTIÓN EMPRESARIAL <span className="text-gradient">INTELIGENTE</span></h2>
              <p className="mt-3 max-w-2xl text-lg text-[#C6D6E4]">La solución administrativa, contable y de facturación electrónica que tu empresa necesita en Ecuador.</p></div>
              <a href={WA_DEMO} target="_blank" rel="noopener" className="flex items-center justify-center gap-2 rounded-full bg-[#00FF88] px-6 py-4 font-bold text-[#050A19] shadow-[0_0_30px_rgba(0,255,136,.4)] hover:brightness-110">Solicitar Demo Odoo <ArrowRight size={18}/></a>
            </div>
            <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {odoo.map((o, i) => <article key={o.title} className={`neon-card glass rounded-3xl p-5 ${i === 2 ? "border-[#00FF88]/50 bg-[#00FF88]/5 md:col-span-2 lg:col-span-1" : ""}`}>
                <div className="flex items-center justify-between"><span className="grid h-11 w-11 place-items-center rounded-xl bg-[#00D4FF]/15 text-[#00D4FF]"><o.icon size={22}/></span><span className="font-display text-xs text-white/30">0{i+1}</span></div>
                <h3 className="mt-4 font-display text-base font-bold leading-snug">{o.title}</h3><p className="mt-2 text-[15px] leading-relaxed text-[#B9CBD9]">{o.desc}</p>
                <ul className="mt-4 space-y-1.5">{o.points.map(p => <li key={p} className="flex items-center gap-2 text-sm text-[#D7E6F0]"><CheckCircle2 size={15} className="shrink-0 text-[#00FF88]"/> {p}</li>)}</ul>
              </article>)}
              <div className="rounded-3xl bg-gradient-to-br from-[#00D4FF] to-[#00FF88] p-5 text-[#050A19] md:col-span-2 lg:col-span-1"><p className="font-display text-lg font-black leading-tight">¿Listo para ordenar tu empresa?</p><p className="mt-2 text-[15px] font-medium">Agenda una demo y mira Odoo funcionando con tu operación.</p><a href={WA_DEMO} target="_blank" rel="noopener" className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#050A19] px-5 py-3 text-sm font-bold text-white">Solicitar Demo Odoo <ArrowRight size={16}/></a></div>
            </div>
          </div>
        </section>

        {/* PRODUCTOS */}
        <section id="productos" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
          <p className="text-xs font-black tracking-[0.3em] text-[#00D4FF]">03 — TIENDA</p>
          <h2 className="mt-2 font-display text-[clamp(1.7rem,5vw,2.8rem)] font-black leading-tight">Productos más buscados <span className="text-gradient">en Quito</span></h2>
          <p className="mt-3 max-w-2xl text-[#9FB3C8]">Encuentra equipos, repuestos y accesorios originales en nuestra tienda. Toca un producto para verlo en TodoTec.</p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            {products.map(p => <a key={p} href="https://todotec.nuxtel.net" target="_blank" rel="noopener" className="group rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold transition hover:border-[#00D4FF] hover:bg-[#00D4FF]/10 hover:text-[#00D4FF]">{p} <span className="ml-1 text-[#00FF88]">↗</span></a>)}
          </div>
          <div className="mt-7 flex flex-col gap-3 rounded-3xl border border-[#00D4FF]/25 bg-[#00D4FF]/5 p-5 sm:flex-row sm:items-center sm:justify-between"><div><p className="font-display font-bold">¿No encuentras lo que buscas?</p><p className="text-sm text-[#9FB3C8]">Pregunta por disponibilidad, precios y entrega en Quito.</p></div><a href="https://todotec.nuxtel.net" target="_blank" rel="noopener" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 font-bold text-[#050A19]">Ir a TodoTec <ArrowRight size={16}/></a></div>
        </section>

        {/* SEO */}
        <section className="border-y border-white/10 bg-[#071026]">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[1.2fr_.8fr]">
            <div><h2 className="font-display text-[clamp(1.6rem,5vw,2.5rem)] font-black leading-tight">¿Buscas en Google soporte TI, cámaras de seguridad o computadoras en Quito?</h2>
            <p className="mt-4 leading-relaxed text-[#C6D6E4]">En NUXTEL somos expertos en <strong className="text-white">soporte técnico de computadoras en Quito</strong>, <strong className="text-white">instalación de cámaras de seguridad en Quito</strong>, <strong className="text-white">venta de computadoras y repuestos en Quito</strong>, <strong className="text-white">sistema Odoo para facturación electrónica SRI en Ecuador</strong> y <strong className="text-white">contabilidad Odoo en Quito</strong>. Acompañamos a hogares y empresas con soluciones claras, equipos originales y un servicio que se entiende sin tecnicismos.</p>
            <p className="mt-3 leading-relaxed text-[#9FB3C8]">Si necesitas video vigilancia, mantenimiento preventivo, redes, computadoras o una plataforma administrativa que cumpla con el SRI, estás en el lugar correcto.</p></div>
            <div className="glass rounded-3xl p-5"><h3 className="font-display text-lg font-bold">Por qué elegir NUXTEL</h3><ul className="mt-4 space-y-3">{["Atención rápida y cercana en Quito","Soluciones integrales: soporte, seguridad, equipos y Odoo","Equipos y repuestos originales","Facturación electrónica 100% legal en Ecuador","Acompañamiento antes, durante y después del servicio"].map(x => <li key={x} className="flex gap-2 text-[15px] leading-snug"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#00FF88]"/> {x}</li>)}</ul></div>
          </div>
        </section>

        {/* CONTACTO */}
        <section id="contacto" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="grid gap-6 lg:grid-cols-[1fr_1.05fr]">
            <div>
              <p className="text-xs font-black tracking-[0.3em] text-[#00FF88]">04 — CONTACTO</p><h2 className="mt-2 font-display text-[clamp(1.7rem,5vw,2.7rem)] font-black leading-tight">Hablemos de tu <span className="text-gradient">próximo proyecto</span></h2>
              <div className="mt-6 space-y-3 text-[15px]">{[
                [Globe, "todotec.nuxtel.net | nuxtel.net"],
                [Mail, "soporte@nuxtel.net"],
                [Phone, "WhatsApp +593 995602624"],
                [MapPin, "Quito - Ecuador, Laureles Oe1-184 y Pasaje Dulcamara"],
                [Clock, "Lunes a Viernes • 09:00 - 18:00"],
              ].map(([Icon, txt]: any) => <p key={txt} className="flex items-start gap-3"><Icon size={18} className="mt-0.5 shrink-0 text-[#00D4FF]"/> <span className="[overflow-wrap:anywhere]">{txt}</span></p>)}
              </div>
              <div className="mt-8 text-center">
                <a href={WA} target="_blank" rel="noopener" aria-label="Escanea para WhatsApp — abrir WhatsApp de NUXTEL" className="mx-auto block w-full max-w-[300px] rounded-[24px] bg-white p-4 shadow-[0_0_32px_rgba(0,212,255,.35)] transition hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-[#00FF88]/60">
                  <img src={qrUrl} alt="Código QR oficial para abrir WhatsApp de NUXTEL" className="block h-auto w-full rounded-lg" />
                </a>
                <p className="mt-4 font-display text-base font-black tracking-wide text-[#00FF88] [text-shadow:0_0_18px_rgba(0,255,136,.65)]">Escanea para WhatsApp</p>
                <p className="mt-1 text-base font-bold text-white">+593 995602624</p>
              </div>
            </div>
            <form onSubmit={sendWhatsApp} className="glass rounded-[28px] p-5 sm:p-6">
              <h3 className="font-display text-lg font-bold">Envíanos un mensaje</h3><p className="mt-1 text-sm text-[#9FB3C8]">Se abrirá WhatsApp con tu mensaje listo para enviar.</p>
              <label className="mt-5 block text-sm font-bold" htmlFor="nombre">Nombre *</label><input id="nombre" required value={name} onChange={e=>setName(e.target.value)} placeholder="Tu nombre" className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050A19]/70 px-4 py-3 outline-none placeholder:text-white/35 focus:border-[#00D4FF]"/>
              <label className="mt-4 block text-sm font-bold" htmlFor="empresa">Empresa</label><input id="empresa" value={company} onChange={e=>setCompany(e.target.value)} placeholder="Nombre de tu empresa (opcional)" className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050A19]/70 px-4 py-3 outline-none placeholder:text-white/35 focus:border-[#00D4FF]"/>
              <label className="mt-4 block text-sm font-bold" htmlFor="mensaje">Mensaje *</label><textarea id="mensaje" required rows={4} value={message} onChange={e=>setMessage(e.target.value)} placeholder="Cuéntanos qué necesitas: soporte, cámaras, computadoras u Odoo..." className="mt-1.5 w-full resize-y rounded-xl border border-white/15 bg-[#050A19]/70 px-4 py-3 outline-none placeholder:text-white/35 focus:border-[#00D4FF]"/>
              <button type="submit" className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#00FF88] px-5 py-3.5 font-bold text-[#050A19] shadow-[0_0_24px_rgba(0,255,136,.35)] hover:brightness-110"><MessageCircle size={18}/> Enviar por WhatsApp</button>
              {sent && <p className="mt-3 rounded-xl bg-[#00FF88]/10 px-3 py-2 text-center text-sm font-semibold text-[#00FF88]">WhatsApp abierto con tu mensaje. ¡Gracias por escribirnos!</p>}
              <p className="mt-3 text-center text-xs text-[#9FB3C8]">Sin spam. Respondemos en horario de oficina.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-black/30">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-center sm:px-6 md:flex-row md:text-left">
          <div className="flex items-center gap-3 bg-[#050A19]">
            <img src={hexagonUrl} alt="NUXTEL — Hexágono" className="block h-10 w-10 shrink-0" style={{ objectFit: "contain", background: "#050A19", borderRadius: 0, display: "block" }} />
            <div><p className="font-display font-black tracking-widest">NUXTEL 2026</p><p className="text-xs tracking-[0.12em] text-[#00FF88]">Nuxtel integrando tecnología</p></div>
          </div>
          <p className="text-sm text-[#9FB3C8]">Soporte TI • Video Seguridad • Vigilancia • Computadoras • Odoo en Quito, Ecuador.</p>
          <a href={WA} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full border border-[#00FF88]/50 px-4 py-2 text-sm font-bold text-[#00FF88]"><MessageCircle size={16} /> WhatsApp</a>
        </div>
      </footer>

      <a href={WA} target="_blank" rel="noopener" aria-label="Abrir WhatsApp de NUXTEL" className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#00FF88] text-[#050A19] shadow-[0_0_30px_rgba(0,255,136,.55)] transition hover:scale-105"><MessageCircle size={28}/><span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-[#050A19] bg-[#00D4FF]"/></a>
    </div>
  );
}
