import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Calculator,
  Check,
  ChevronDown,
  Cookie,
  FileText,
  Globe,
  LifeBuoy,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Monitor,
  ShieldCheck,
  ShoppingBag,
  TrendingUp,
  Video,
  Wrench,
  X,
} from "lucide-react";
import "./index.css";
import imagotipoUrl from "container:///mnt/data/src/assets/620cce85202a001f-img-u7542669904627165164-1.png?width=1200";
import hexagonoUrl from "container:///mnt/data/src/assets/7ea26e7a094a2fe9-img-u7542691016538775466-1.png?width=256";
/* El imagotipo y el hexágono suelto son exactamente las imágenes
   adjuntas por el usuario, sin redibujarlas. El hexágono adjunto se
   usa igual en el encabezado, en el pie y como favicon, para que
   quede uniforme en los tres sitios. */

/* ------------------------------------------------------------------ */
/*  Hexágono adjunto: el mismo en encabezado, pie y favicon           */
/* ------------------------------------------------------------------ */

function Hexagon({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <img
      src={hexagonoUrl}
      alt=""
      aria-hidden="true"
      className={`${className} shrink-0 rounded-[10px] object-cover shadow-[0_0_14px_rgba(31,200,232,0.45)] ring-1 ring-[var(--line)]`}
    />
  );
}

/** Imagotipo completo: la imagen adjunta tal cual, sin redibujar.
 *  mix-blend-screen funde su fondo azul casi negro con el fondo de la
 *  página para que no se vea el rectángulo de la imagen. */
function Isologo({ className = "" }: { className?: string }) {
  return (
    <img
      src={imagotipoUrl}
      alt="NUXTEL, integrando tecnología"
      className={`${className} mix-blend-screen`}
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Líneas animadas, como las de la versión V2: recorridos tipo        */
/*  circuito cuyos segmentos de línea avanzan sin parar                */
/* ------------------------------------------------------------------ */

function DottedLines({ className = "" }: { className?: string }) {
  const paths = [
    { d: "M-20 110 H400 L465 175 H1220", stroke: "#1fc8e8", duration: "2.6s", reverse: false },
    { d: "M-20 495 H285 L350 430 H745 L810 495 H1220", stroke: "#25d98d", duration: "3.4s", reverse: true },
    { d: "M175 -20 V175 L240 240 V620", stroke: "#1f7bff", duration: "3s", reverse: false },
    { d: "M1030 -20 V130 L965 195 V620", stroke: "#1fc8e8", duration: "3.8s", reverse: true },
    { d: "M-20 305 H150 L215 370 H560", stroke: "#25d98d", duration: "2.2s", reverse: false },
    { d: "M1220 320 H1050 L985 255 H700", stroke: "#1f7bff", duration: "2.9s", reverse: true },
  ];
  const nodes: Array<[number, number, string]> = [
    [400, 110, "#1fc8e8"], [465, 175, "#25d98d"], [285, 495, "#25d98d"],
    [810, 495, "#1fc8e8"], [175, 175, "#1f7bff"], [1030, 130, "#1fc8e8"],
    [215, 370, "#25d98d"], [985, 255, "#1f7bff"],
  ];
  return (
    <svg
      viewBox="0 0 1200 600"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      {paths.map((p) => (
        <path
          key={p.d}
          d={p.d}
          stroke={p.stroke}
          strokeWidth="0.8"
          className="dotted-path"
          style={{
            animationDuration: p.duration,
            animationDirection: p.reverse ? "reverse" : "normal",
          }}
        />
      ))}
      {nodes.map(([cx, cy, fill]) => (
        <rect
          key={`${cx}-${cy}`}
          x={cx - 5}
          y={cy - 0.4}
          width="10"
          height="0.8"
          rx="0.4"
          fill={fill}
          className="dotted-node"
        />
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  QR real (versión 3, nivel M, modo byte) generado en el navegador   */
/* ------------------------------------------------------------------ */

function qrModules(text: string): boolean[][] {
  const size = 29; // versión 3
  const eccLen = 26;
  const dataLen = 44; // codewords de datos V3-M
  const bytes = Array.from(new TextEncoder().encode(text));

  // --- flujo de bits de datos ---
  const bits: number[] = [];
  const push = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
  };
  push(0b0100, 4);
  push(bytes.length, 8);
  bytes.forEach((b) => push(b, 8));
  push(0, Math.min(4, dataLen * 8 - bits.length));
  while (bits.length % 8 !== 0) bits.push(0);
  const data: number[] = [];
  for (let i = 0; i < bits.length; i += 8) {
    let b = 0;
    for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
    data.push(b);
  }
  for (let pad = 0xec; data.length < dataLen; pad ^= 0xec ^ 0x11) data.push(pad);

  // --- Reed-Solomon ---
  const mul = (x: number, y: number) => {
    let z = 0;
    for (let i = 7; i >= 0; i--) {
      z = (z << 1) ^ ((z >>> 7) * 0x11d);
      if (((y >>> i) & 1) !== 0) z ^= x;
    }
    return z & 0xff;
  };
  const divisor = new Array(eccLen).fill(0);
  divisor[eccLen - 1] = 1;
  let root = 1;
  for (let i = 0; i < eccLen; i++) {
    for (let j = 0; j < divisor.length; j++) {
      divisor[j] = mul(divisor[j], root);
      if (j + 1 < divisor.length) divisor[j] ^= divisor[j + 1];
    }
    root = mul(root, 0x02);
  }
  const ecc = new Array(eccLen).fill(0);
  for (const b of data) {
    const factor = b ^ ecc.shift();
    ecc.push(0);
    for (let i = 0; i < ecc.length; i++) ecc[i] ^= mul(divisor[i], factor);
  }

  const allBits: number[] = [];
  [...data, ...ecc].forEach((b) => push2(allBits, b));
  function push2(arr: number[], b: number) {
    for (let i = 7; i >= 0; i--) arr.push((b >>> i) & 1);
  }
  for (let i = 0; i < 7; i++) allBits.push(0); // bits de resto V3

  // --- módulos de función ---
  const mod: boolean[][] = Array.from({ length: size }, () => new Array(size).fill(false));
  const fn: boolean[][] = Array.from({ length: size }, () => new Array(size).fill(false));
  const setFn = (x: number, y: number, v: boolean) => {
    if (x >= 0 && x < size && y >= 0 && y < size) { mod[y][x] = v; fn[y][x] = true; }
  };
  for (let i = 0; i < size; i++) { setFn(6, i, i % 2 === 0); setFn(i, 6, i % 2 === 0); }
  const finder = (cx: number, cy: number) => {
    for (let dy = -4; dy <= 4; dy++)
      for (let dx = -4; dx <= 4; dx++) {
        const dist = Math.max(Math.abs(dx), Math.abs(dy));
        setFn(cx + dx, cy + dy, dist !== 2 && dist !== 4);
      }
  };
  finder(3, 3); finder(size - 4, 3); finder(3, size - 4);
  for (let dy = -2; dy <= 2; dy++)
    for (let dx = -2; dx <= 2; dx++)
      setFn(22 + dx, 22 + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
  // reserva de bits de formato
  for (let i = 0; i < 6; i++) setFn(8, i, true);
  setFn(8, 7, true); setFn(8, 8, true); setFn(7, 8, true);
  for (let i = 9; i < 15; i++) setFn(14 - i, 8, true);
  for (let i = 0; i < 8; i++) setFn(size - 1 - i, 8, true);
  for (let i = 8; i < 15; i++) setFn(8, size - 15 + i, true);
  setFn(8, size - 8, true);

  // --- colocación de datos en zigzag, máscara 0 ---
  let k = 0;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert++) {
      for (let j = 0; j < 2; j++) {
        const x = right - j;
        const upward = ((right + 1) & 2) === 0;
        const y = upward ? size - 1 - vert : vert;
        if (!fn[y][x]) {
          let bit = k < allBits.length ? allBits[k++] === 1 : false;
          if ((x + y) % 2 === 0) bit = !bit;
          mod[y][x] = bit;
        }
      }
    }
  }

  // --- bits de formato: nivel M (00), máscara 0 ---
  const fmtData = 0;
  let rem = fmtData;
  for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
  const fmt = ((fmtData << 10) | rem) ^ 0x5412;
  const getBit = (i: number) => ((fmt >>> i) & 1) !== 0;
  for (let i = 0; i <= 5; i++) setFn(8, i, getBit(i));
  setFn(8, 7, getBit(6));
  setFn(8, 8, getBit(7));
  setFn(7, 8, getBit(8));
  for (let i = 9; i < 15; i++) setFn(14 - i, 8, getBit(i));
  for (let i = 0; i < 8; i++) setFn(size - 1 - i, 8, getBit(i));
  for (let i = 8; i < 15; i++) setFn(8, size - 15 + i, getBit(i));
  setFn(8, size - 8, true);
  return mod;
}

function QrCode({ value, className = "" }: { value: string; className?: string }) {
  const modules = useMemo(() => qrModules(value), [value]);
  const quiet = 2;
  const n = modules.length + quiet * 2;
  const path = useMemo(() => {
    let d = "";
    modules.forEach((row, y) =>
      row.forEach((on, x) => {
        if (on) d += `M${x + quiet} ${y + quiet}h1v1h-1z`;
      }),
    );
    return d;
  }, [modules]);
  return (
    <svg viewBox={`0 0 ${n} ${n}`} className={className} role="img"
      aria-label={`Código QR de contacto de NUXTEL: ${value}`}>
      <rect width={n} height={n} fill="#ffffff" />
      <path d={path} fill="#07182b" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Contenido                                                          */
/* ------------------------------------------------------------------ */

const WHATSAPP = "https://wa.me/593995602624";
const TIENDAS = [
  { label: "pymes", href: "https://pymes.nuxtel.net/shop", note: "Tienda para pymes" },
  { label: "Globalstore", href: "https://globalstore.nuxtel.net/shop", note: "Tienda global" },
];
const NAV = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Odoo", href: "#odoo" },
  { label: "SEO", href: "#seo" },
  { label: "Contacto", href: "#contacto" },
];

const SERVICIOS = [
  {
    icon: LifeBuoy,
    title: "Soporte TI",
    text: "Soporte técnico para tu empresa: diagnóstico, mantenimiento preventivo y correctivo, y asistencia cuando algo deja de funcionar.",
  },
  {
    icon: Video,
    title: "Videovigilancia",
    text: "Instalación y mantenimiento de sistemas de seguridad por video y vigilancia para oficinas, locales y bodegas.",
  },
  {
    icon: Monitor,
    title: "Equipos y tecnología",
    text: "Venta de productos tecnológicos, computadoras, repuestos y accesorios, con asesoría para elegir lo que tu operación necesita.",
  },
  {
    icon: Wrench,
    title: "Instalación y mantenimiento",
    text: "Puesta en marcha de equipos y redes, cableado y mantenimiento programado para que la tecnología no se detenga.",
  },
  {
    icon: Calculator,
    title: "Odoo administrativo y contable",
    text: "Solución administrativa, contable y de facturación electrónica con Odoo, adaptada a la normativa de Ecuador.",
    href: "#odoo",
  },
  {
    icon: TrendingUp,
    title: "SEO para tus clientes",
    text: "Posicionamiento en los principales buscadores para que los clientes que buscan tus productos te encuentren primero.",
    href: "#seo",
  },
];

const ODOO_PUNTOS = [
  "Administración de ventas, compras, inventario y clientes en un solo sistema",
  "Contabilidad integrada con tus operaciones diarias",
  "Facturación electrónica conforme a los requisitos del SRI",
  "Tiendas en línea conectadas con tu inventario: pymes y Globalstore",
];

const SEO_PUNTOS = [
  "Títulos y descripciones pensados para lo que tus clientes buscan",
  "Palabras clave de tus productos y servicios en Ecuador",
  "Páginas rápidas y claras para los principales buscadores",
  "Ficha y datos de contacto consistentes: nuxtel.net, correo y WhatsApp",
];

/* ------------------------------------------------------------------ */
/*  Cabecera con menú Tiendas (a la izquierda de Inicio)               */
/* ------------------------------------------------------------------ */

function Header({ policy = false }: { policy?: boolean }) {
  const [tiendasOpen, setTiendasOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const base = policy ? "/" : "";
  return (
    <header
      data-safe-area-sticky-top
      className="sticky z-40 border-b border-[var(--line)] bg-[rgba(5,15,28,0.92)] backdrop-blur"
      style={{ top: "var(--safe-area-inset-top)" }}
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3 sm:px-6">
        <a href={policy ? "#inicio" : "#inicio"} className="flex items-center gap-2.5" aria-label="NUXTEL, inicio">
          <Hexagon className="h-10 w-10" />
          <span className="leading-none">
            <span className="display grad-text block text-lg tracking-wide">NUXTEL</span>
            <span className="block text-[10px] font-semibold tracking-[0.22em] text-[var(--muted)]">
              INTEGRANDO TECNOLOGÍA
            </span>
          </span>
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          className="ml-auto rounded-lg border border-[var(--line)] p-2 text-[var(--ink)] lg:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <nav
          aria-label="Principal"
          className={`${menuOpen ? "flex" : "hidden"} w-full flex-col gap-1 pb-2 lg:ml-auto lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-1 lg:pb-0`}
        >
          {/* Tiendas, a la izquierda de Inicio */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setTiendasOpen((v) => !v)}
              aria-expanded={tiendasOpen}
              aria-haspopup="true"
              className="flex w-full items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold text-[var(--ink)] transition hover:bg-[var(--surface)] lg:w-auto"
            >
              <ShoppingBag className="h-4 w-4 text-[var(--green)]" />
              Tiendas
              <ChevronDown className={`h-4 w-4 transition-transform ${tiendasOpen ? "rotate-180" : ""}`} />
            </button>
            {tiendasOpen && (
              <div className="mt-1 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-2xl shadow-black/50 lg:absolute lg:left-0 lg:top-full lg:mt-2 lg:w-64">
                {TIENDAS.map((t) => (
                  <a
                    key={t.href}
                    href={t.href}
                    target="_blank"
                    rel="noopener"
                    onClick={() => { setTiendasOpen(false); setMenuOpen(false); }}
                    className="flex items-center justify-between gap-3 px-4 py-3 transition hover:bg-[var(--surface-2)]"
                  >
                    <span>
                      <span className="block text-sm font-bold">{t.label}</span>
                      <span className="block text-xs text-[var(--muted)]">{t.note} · {t.href.replace("https://", "")}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--cyan)]" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {NAV.map((item) => (
            <a
              key={item.href}
              href={`${base}${item.href}`}
              onClick={() => setMenuOpen(false)}
              className="rounded-full px-3.5 py-2 text-sm font-semibold text-[var(--muted)] transition hover:bg-[var(--surface)] hover:text-[var(--ink)]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener"
            className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--green)] px-4 py-2 text-sm font-bold text-[#04331d] transition hover:brightness-110 lg:ml-2 lg:mt-0"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/*  Pie con los dos botones de políticas                               */
/* ------------------------------------------------------------------ */

function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--bg-2)]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div>
            <div className="flex items-center gap-3">
              <Hexagon className="h-12 w-12" />
              <span className="display text-xl tracking-wide">NUXTEL 2027</span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--muted)]">
              Integrando tecnología en Quito, Ecuador. Soporte TI, videovigilancia,
              equipos, Odoo y SEO.
            </p>
            <p className="mt-3 flex items-center gap-2 text-sm text-[var(--muted)]">
              <MapPin className="h-4 w-4 shrink-0 text-[var(--cyan)]" />
              Laureles Oe1-184 y pasaje Dulcamara, Quito, Ecuador
            </p>
          </div>

          <nav aria-label="Tiendas" className="min-w-[160px]">
            <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--muted)]">Tiendas</h2>
            <ul className="mt-3 space-y-2 text-sm font-semibold">
              {TIENDAS.map((t) => (
                <li key={t.href}>
                  <a href={t.href} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 hover:text-[var(--cyan)]">
                    {t.label} <ArrowUpRight className="h-3.5 w-3.5 text-[var(--cyan)]" />
                  </a>
                </li>
              ))}
              <li>
                <a href="https://todotec.nuxtel.net" target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 hover:text-[var(--cyan)]">
                  todotec.nuxtel.net <ArrowUpRight className="h-3.5 w-3.5 text-[var(--cyan)]" />
                </a>
              </li>
            </ul>
          </nav>

          <div className="min-w-[220px]">
            <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--muted)]">Legal</h2>
            <div className="mt-3 flex flex-col items-start gap-2.5">
              <a
                href="#privacy"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 text-sm font-bold transition hover:border-[var(--cyan)] hover:text-[var(--cyan)]"
              >
                <FileText className="h-4 w-4 text-[var(--cyan)]" />
                Políticas de privacidad
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="#cookie-policy"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 text-sm font-bold transition hover:border-[var(--cyan)] hover:text-[var(--cyan)]"
              >
                <Cookie className="h-4 w-4 text-[var(--cyan)]" />
                Cookie policy
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
        <p className="mt-10 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-[var(--line)] pt-5 text-xs text-[var(--muted)]">
          <span>© 2027 NUXTEL · nuxtel.net · soporte@nuxtel.net · +593 995602624</span>
          <span aria-hidden="true">·</span>
          <a
            href="https://www.meta.ai/share/a/43a82bb2-4e7d-49f5-bda1-0a4ceee5d976"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1 font-semibold hover:text-[var(--cyan)]"
          >
            Versión de referencia de las líneas animadas
            <ArrowUpRight className="h-3.5 w-3.5 text-[var(--cyan)]" />
          </a>
        </p>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  Páginas de políticas (privacy / cookie-policy)                     */
/* ------------------------------------------------------------------ */

type PolicySection = { title: string; body: string[] };

const PRIVACY: PolicySection[] = [
  {
    title: "Responsable del tratamiento",
    body: [
      "NUXTEL, de Franklin Vicente Quezada Orozco, es responsable del tratamiento de los datos personales recogidos en nuxtel.net, todotec.nuxtel.net, pymes.nuxtel.net y globalstore.nuxtel.net. Contacto: soporte@nuxtel.net, Laureles Oe1-184 y pasaje Dulcamara, Quito, Ecuador.",
      "Esta política se rige por la Ley Orgánica de Protección de Datos Personales (LOPDP) de Ecuador. Última actualización: diciembre de 2026.",
    ],
  },
  {
    title: "Datos que tratamos",
    body: [
      "Datos de contacto que nos entregas (nombre, correo, teléfono o WhatsApp), datos técnicos de navegación (dirección IP, navegador y páginas visitadas), datos de cliente y de facturación necesarios para venderte productos y servicios, y el contenido de tus mensajes de soporte.",
    ],
  },
  {
    title: "Finalidades y base legal",
    body: [
      "Atender tus consultas y pedidos, prestar soporte TI y los servicios contratados, emitir facturación electrónica, gestionar las tiendas en línea y mejorar el sitio. La base legal es tu consentimiento, la ejecución del contrato contigo y el cumplimiento de obligaciones legales y tributarias.",
    ],
  },
  {
    title: "Cookies",
    body: [
      "Usamos cookies técnicas y de preferencias para que el sitio y las tiendas Odoo funcionen. El detalle está en nuestra Cookie policy.",
    ],
  },
  {
    title: "Encargados y destinatarios",
    body: [
      "Podemos apoyarnos en proveedores de alojamiento, correo, mensajería y analítica que tratan datos por cuenta de NUXTEL. No vendemos tus datos personales. Solo los comunicamos a autoridades cuando la ley lo exige.",
    ],
  },
  {
    title: "Conservación y seguridad",
    body: [
      "Conservamos los datos mientras dure la relación contigo y los plazos legales de facturación. Aplicamos medidas técnicas y organizativas razonables para protegerlos frente a accesos no autorizados.",
    ],
  },
  {
    title: "Tus derechos",
    body: [
      "Puedes ejercer tus derechos de acceso, rectificación, actualización, eliminación, oposición y portabilidad (derechos ARCO y demás reconocidos por la LOPDP) escribiendo a soporte@nuxtel.net. Responderemos en los plazos que marca la ley.",
    ],
  },
];

const COOKIES: PolicySection[] = [
  {
    title: "Qué son las cookies",
    body: [
      "Las cookies son pequeños archivos que el sitio guarda en tu navegador para recordar tu sesión y tus preferencias. Esta política aplica a nuxtel.net y a las tiendas Odoo pymes.nuxtel.net y globalstore.nuxtel.net. Última actualización: 22 de diciembre de 2026.",
    ],
  },
  {
    title: "Cookies técnicas (necesarias)",
    body: [
      "session_id: mantiene tu sesión en la tienda Odoo. frontend_lang: recuerda el idioma elegido. website_cookies_bar: recuerda que aceptaste el aviso de cookies. tz: guarda tu zona horaria para mostrar horarios correctos.",
    ],
  },
  {
    title: "Cookies de preferencias y analíticas",
    body: [
      "Las de preferencias recuerdan ajustes como idioma o moneda. Si Google Analytics está activo, puede usar _ga y _gid para medir visitas de forma agregada; si no está activo, esas cookies no se instalan.",
    ],
  },
  {
    title: "Cookies publicitarias",
    body: [
      "Solo se usarían si activamos campañas que las requieran, y se informaría en esta página antes de instalarlas.",
    ],
  },
  {
    title: "Cómo gestionarlas",
    body: [
      "Puedes bloquear o borrar las cookies desde los ajustes de tu navegador. Si bloqueas las técnicas, la tienda puede dejar de funcionar (por ejemplo, el carrito o el inicio de sesión).",
    ],
  },
  {
    title: "Tus derechos y contacto",
    body: [
      "Para ejercer tus derechos sobre tus datos personales conforme a la LOPDP, escribe a soporte@nuxtel.net.",
    ],
  },
];

function PolicyPage({ kind }: { kind: "privacy" | "cookies" }) {
  const isPrivacy = kind === "privacy";
  const sections = isPrivacy ? PRIVACY : COOKIES;
  return (
    <>
      <Header policy />
      <main className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
        <div className="flex items-center gap-3 text-[var(--cyan)]">
          {isPrivacy ? <ShieldCheck className="h-6 w-6" /> : <Cookie className="h-6 w-6" />}
          <span className="text-sm font-bold uppercase tracking-[0.2em]">NUXTEL · nuxtel.net</span>
        </div>
        <h1 className="display mt-4 text-3xl leading-snug sm:text-4xl">
          {isPrivacy ? "Políticas de privacidad" : "Cookie policy"}
        </h1>
        <p className="mt-3 text-sm text-[var(--muted)]">
          {isPrivacy
            ? "Política de Privacidad de NUXTEL · diciembre de 2026"
            : "Política de Cookies de NUXTEL · 22 de diciembre de 2026"}
        </p>
        <div className="mt-10 space-y-9">
          {sections.map((s, i) => (
            <section key={s.title}>
              <h2 className="display text-xl">
                <span className="mr-2 text-[var(--cyan)]">{i + 1}.</span>
                {s.title}
              </h2>
              {s.body.map((p) => (
                <p key={p.slice(0, 32)} className="mt-2.5 leading-relaxed text-[var(--muted)]">{p}</p>
              ))}
            </section>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-3">
          <a href="#inicio" className="rounded-full bg-[var(--blue)] px-5 py-2.5 text-sm font-bold text-white transition hover:brightness-110">
            Volver a la landing
          </a>
          <a
            href={isPrivacy ? "#cookie-policy" : "#privacy"}
            className="rounded-full border border-[var(--line)] px-5 py-2.5 text-sm font-bold transition hover:border-[var(--cyan)] hover:text-[var(--cyan)]"
          >
            {isPrivacy ? "Ver Cookie policy" : "Ver Políticas de privacidad"}
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Landing                                                            */
/* ------------------------------------------------------------------ */

function Landing() {
  return (
    <>
      <Header />
      <main>
        {/* HERO */}
        <section id="inicio" className="circuit-bg relative overflow-x-clip">
          <DottedLines className="opacity-60" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:pb-24 lg:pt-20">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[rgba(11,33,56,0.7)] px-3.5 py-1.5 text-xs font-bold tracking-wide text-[var(--muted)]">
                <span className="h-2 w-2 rounded-full bg-[var(--green)]" />
                QUITO, ECUADOR · nuxtel.net
              </p>
              <h1 className="display mt-6 text-[clamp(1.9rem,5.6vw,3.3rem)] leading-[1.18]">
                Tecnología que mantiene tu empresa{" "}
                <span className="grad-text">en marcha</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--muted)]">
                Soporte TI, videovigilancia, equipos y repuestos, Odoo administrativo,
                contable y de facturación electrónica, y SEO para que tus clientes te
                encuentren en los principales buscadores.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={WHATSAPP} target="_blank" rel="noopener"
                  className="pulse-ring inline-flex items-center gap-2 rounded-full bg-[var(--green)] px-6 py-3.5 font-bold text-[#04331d] transition hover:brightness-110">
                  <MessageCircle className="h-5 w-5" /> Escríbenos por WhatsApp
                </a>
                <a href="#servicios"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[rgba(11,33,56,0.7)] px-6 py-3.5 font-bold transition hover:border-[var(--cyan)] hover:text-[var(--cyan)]">
                  Ver servicios
                </a>
              </div>
              <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-[var(--muted)]">
                <li className="inline-flex items-center gap-1.5"><Globe className="h-4 w-4 text-[var(--cyan)]" /> nuxtel.net</li>
                <li className="inline-flex items-center gap-1.5"><Globe className="h-4 w-4 text-[var(--cyan)]" /> todotec.nuxtel.net</li>
                <li className="inline-flex items-center gap-1.5"><Mail className="h-4 w-4 text-[var(--cyan)]" /> soporte@nuxtel.net</li>
              </ul>
            </div>

            <div className="relative mx-auto w-full max-w-[560px]">
              <div className="overflow-hidden rounded-[28px] border border-[var(--line)] bg-[#02061a] shadow-2xl shadow-black/60">
                <Isologo className="block h-auto w-full" />
              </div>
              <div className="absolute -top-5 right-4 rounded-2xl border border-[var(--line)] bg-[rgba(8,26,46,0.92)] px-4 py-3 shadow-xl">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--muted)]">Odoo + SRI</p>
                <p className="text-sm font-bold">Facturación electrónica</p>
              </div>
              <div className="absolute -bottom-6 right-4 rounded-2xl border border-[var(--line)] bg-[rgba(8,26,46,0.92)] px-4 py-3 shadow-xl">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--muted)]">SEO</p>
                <p className="text-sm font-bold">Que te encuentren primero</p>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICIOS — isologo transparente sobre la palabra, hasta la O */}
        <section id="servicios" className="relative overflow-x-clip border-t border-[var(--line)]">
          <DottedLines className="opacity-40" />
          <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
            <div className="mx-auto w-fit max-w-full">
              {/* el imagotipo adjunto mide el ancho de SERVICI + la O (8 de 9 letras) */}
              <Isologo className="block h-auto w-[88%] max-w-full" />
              <h2 className="display outline-word whitespace-nowrap text-[clamp(1.85rem,8vw,5.3rem)] leading-[1.15] tracking-[0.01em]">
                SERVICIOS
              </h2>
            </div>

            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICIOS.map((s) => {
                const Icon = s.icon;
                const card = (
                  <>
                    <span className="inline-flex rounded-2xl bg-[linear-gradient(135deg,rgba(31,123,255,0.25),rgba(37,217,141,0.2))] p-3 text-[var(--cyan)]">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="display mt-4 text-base leading-relaxed">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{s.text}</p>
                    {s.href && (
                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[var(--cyan)]">
                        Ver más <ArrowUpRight className="h-4 w-4" />
                      </span>
                    )}
                  </>
                );
                const cls = "block rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 transition hover:-translate-y-1 hover:border-[rgba(31,200,232,0.55)]";
                return s.href ? (
                  <a key={s.title} href={s.href} className={cls}>{card}</a>
                ) : (
                  <article key={s.title} className={cls}>{card}</article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ODOO */}
        <section id="odoo" className="border-t border-[var(--line)] bg-[var(--bg-2)]">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--green)]">Odoo</p>
              <h2 className="display mt-3 text-[clamp(1.55rem,4.4vw,2.55rem)] leading-[1.25]">
                Solución administrativa, contable y de{" "}
                <span className="grad-text">facturación electrónica</span>
              </h2>
              <p className="mt-4 leading-relaxed text-[var(--muted)]">
                Con Odoo ordenas la administración de tu negocio y emites tus
                comprobantes electrónicos sin salir del sistema, con tus tiendas
                en línea conectadas al mismo inventario.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                {TIENDAS.map((t) => (
                  <a key={t.href} href={t.href} target="_blank" rel="noopener"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 py-3 text-sm font-bold transition hover:border-[var(--green)] hover:text-[var(--green)]">
                    <ShoppingBag className="h-4 w-4 text-[var(--green)]" />
                    Tienda {t.label} <ArrowUpRight className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
            <ul className="space-y-3">
              {ODOO_PUNTOS.map((p) => (
                <li key={p} className="flex gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
                  <span className="mt-0.5 shrink-0 rounded-full bg-[rgba(37,217,141,0.18)] p-1.5 text-[var(--green)]">
                    <Check className="h-4 w-4" />
                  </span>
                  <span className="leading-relaxed">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* SEO */}
        <section id="seo" className="circuit-bg border-t border-[var(--line)]">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
            <ul className="order-2 space-y-3 lg:order-1">
              {SEO_PUNTOS.map((p) => (
                <li key={p} className="flex gap-3 rounded-2xl border border-[var(--line)] bg-[rgba(11,33,56,0.85)] p-5">
                  <span className="mt-0.5 shrink-0 rounded-full bg-[rgba(31,200,232,0.18)] p-1.5 text-[var(--cyan)]">
                    <Check className="h-4 w-4" />
                  </span>
                  <span className="leading-relaxed">{p}</span>
                </li>
              ))}
            </ul>
            <div className="order-1 lg:order-2">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--cyan)]">SEO</p>
              <h2 className="display mt-3 text-[clamp(1.55rem,4.4vw,2.55rem)] leading-[1.25]">
                Que los clientes que buscan tus productos{" "}
                <span className="grad-text">te encuentren</span>
              </h2>
              <p className="mt-4 leading-relaxed text-[var(--muted)]">
                Posicionamiento en los principales buscadores para tus productos y
                servicios en Ecuador: esta misma página ya lleva el título y la
                descripción de NUXTEL integrando tecnología, pensados para buscadores.
              </p>
              <a href={WHATSAPP} target="_blank" rel="noopener"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-[var(--blue)] px-6 py-3.5 font-bold text-white transition hover:brightness-110">
                <TrendingUp className="h-5 w-5" /> Quiero posicionar mi negocio
              </a>
            </div>
          </div>
        </section>

        {/* CONTACTO + QR */}
        <section id="contacto" className="relative overflow-x-clip border-t border-[var(--line)] bg-[var(--bg-2)]">
          <DottedLines className="opacity-40" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_auto] lg:py-24">
            <div>
              <h2 className="display text-[clamp(1.55rem,4.4vw,2.55rem)] leading-[1.25]">
                Hablemos de tu <span className="grad-text">próximo proyecto</span>
              </h2>
              <p className="mt-4 max-w-xl leading-relaxed text-[var(--muted)]">
                Escanea el código QR con la cámara de tu teléfono y se abre nuestro
                WhatsApp directo, o contáctanos por cualquiera de estos canales.
              </p>
              <ul className="mt-8 space-y-3.5 font-semibold">
                <li>
                  <a href={WHATSAPP} target="_blank" rel="noopener" className="inline-flex flex-wrap items-center gap-2.5 hover:text-[var(--green)]">
                    <MessageCircle className="h-5 w-5 text-[var(--green)]" /> WhatsApp +593 995602624
                  </a>
                </li>
                <li>
                  <a href="mailto:soporte@nuxtel.net" className="inline-flex flex-wrap items-center gap-2.5 hover:text-[var(--cyan)]">
                    <Mail className="h-5 w-5 text-[var(--cyan)]" /> soporte@nuxtel.net
                  </a>
                </li>
                <li>
                  <a href="https://nuxtel.net" target="_blank" rel="noopener" className="inline-flex flex-wrap items-center gap-2.5 hover:text-[var(--cyan)]">
                    <Globe className="h-5 w-5 text-[var(--cyan)]" /> nuxtel.net
                  </a>
                </li>
                <li>
                  <a href="https://todotec.nuxtel.net" target="_blank" rel="noopener" className="inline-flex flex-wrap items-center gap-2.5 hover:text-[var(--cyan)]">
                    <Globe className="h-5 w-5 text-[var(--cyan)]" /> todotec.nuxtel.net
                  </a>
                </li>
                <li className="inline-flex flex-wrap items-center gap-2.5 text-[var(--muted)]">
                  <MapPin className="h-5 w-5 text-[var(--cyan)]" />
                  Laureles Oe1-184 y pasaje Dulcamara, Quito, Ecuador
                </li>
              </ul>
            </div>

            <a href={WHATSAPP} target="_blank" rel="noopener"
              className="group mx-auto block w-[min(78vw,300px)] rounded-[28px] bg-white p-5 shadow-2xl shadow-black/50 transition hover:-translate-y-1"
              aria-label="Abrir WhatsApp de NUXTEL, +593 995602624">
              <QrCode value={WHATSAPP} className="block w-full" />
              <span className="mt-4 flex items-center justify-center gap-2 text-center font-bold text-[#0a2c52]">
                <MessageCircle className="h-5 w-5 text-[#128c4a]" />
                +593 995602624
              </span>
              <span className="mt-1 block text-center text-xs font-semibold text-[#5b7a94]">
                Escanea o toca para abrir WhatsApp
              </span>
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

/* ------------------------------------------------------------------ */

function routeFromHash(): "landing" | "privacy" | "cookies" {
  if (typeof window === "undefined") return "landing";
  if (window.location.hash === "#privacy") return "privacy";
  if (window.location.hash === "#cookie-policy") return "cookies";
  return "landing";
}

export default function App() {
  const [route, setRoute] = useState(routeFromHash);

  useEffect(() => {
    const onHash = () => {
      const next = routeFromHash();
      setRoute(next);
      if (next !== "landing") window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // SEO: título y descripción de la página
  useEffect(() => {
    document.title =
      route === "privacy"
        ? "Políticas de privacidad · Nuxtel integrando tecnología"
        : route === "cookies"
          ? "Cookie policy · Nuxtel integrando tecnología"
          : "Nuxtel integrando tecnología";
    const desc =
      "Nuxtel integrando tecnología en Quito, Ecuador: soporte TI, videovigilancia, equipos y repuestos, Odoo administrativo, contable y facturación electrónica, y SEO para que tus clientes te encuentren en los principales buscadores.";
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = desc;
    // Favicon: el mismo hexágono adjunto del encabezado y el pie
    let icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!icon) {
      icon = document.createElement("link");
      icon.rel = "icon";
      document.head.appendChild(icon);
    }
    icon.removeAttribute("type");
    icon.href = hexagonoUrl;
  }, [route]);

  return (
    <div
      data-safe-area-inset-root
      className="min-h-screen overflow-x-clip bg-[var(--bg)] text-[var(--ink)]"
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}
    >
      {route === "privacy" ? (
        <PolicyPage kind="privacy" />
      ) : route === "cookies" ? (
        <PolicyPage kind="cookies" />
      ) : (
        <Landing />
      )}
    </div>
  );
}
