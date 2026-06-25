// File: components/home/ExtinguisherScrollScene.tsx
"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useCallback, type CSSProperties } from "react";
import { useLanguage } from "@/components/i18n/LanguageProvider";

/* ─── translations ─────────────────────────────── */
const T = {
  en: {
    brand: "HALON GROUP",
    sub: "Advanced Fire Extinguishing Solutions For Every Need",
    cta1: "Explore Products", cta2: "Service Center",
    scenes: [
      { n:"00", kicker:"RISK", h:"Every fire story starts before the flame.", p:"Risk awareness, access, pressure readiness, and the right extinguishing response form the first layer of industrial fire protection." },
      { n:"01", kicker:"MANUFACTURING", h:"30–45 tons of protection. Every day.", p:"Halon Group's New Borg El Arab factory produces certified fire extinguishing powder and safety materials at industrial scale, daily." },
      { n:"02", kicker:"RESPONSE", h:"The moment the hose bends and powder flows.", p:"When a fire event is declared, every component engages — hose orientation, pressure discharge, powder trajectory, and nozzle velocity." },
      { n:"03", kicker:"SERVICE", h:"Maintained systems outperform installed ones.", p:"3000m² service center: inspection, refilling, pressure testing, technical reports, spare parts, and mobile field maintenance vehicles." },
      { n:"04", kicker:"TRUST", h:"Nine certifications. Three continents.", p:"UL, ISO 9001, ISO 14001, ISO 45001, CE, GMP, NIS, and Civil Protection — earned on the factory floor, verified internationally." },
    ],
    proof: [
      { v:"30–45T", l:"Daily Production" }, { v:"3000m²", l:"Service Center" },
      { v:"UL", l:"Certified Powder" }, { v:"EU/GR", l:"European Branch" },
    ],
    products: {
      eyebrow:"PRODUCT ECOSYSTEM", h:"One platform. Twelve product families.",
      p:"From ABC dry chemical powder to FM200 suppression systems — every Halon product connects into a complete fire protection network.",
      items:[
        { n:"01", t:"Dry Chemical Powder", d:"UL-certified ABC powder", href:"/product-category/dry-chemical-powder" },
        { n:"02", t:"Fire Extinguisher", d:"Portable & industrial", href:"/product-category/fire-extinguisher" },
        { n:"03", t:"Fire Retardant", d:"Surfaces & structures", href:"/product-category/fire-retardant" },
        { n:"04", t:"Foam Concentrates", d:"Petrochemical hazards", href:"/product-category/foam-concentrates" },
        { n:"05", t:"Fire Pumps", d:"Electric & diesel systems", href:"/product-category/fire-pumps" },
        { n:"06", t:"Suppression Systems", d:"FM200, CO2, sprinkler", href:"/product-category/suppression-systems" },
        { n:"07", t:"Anti-Heat", d:"Thermal protection", href:"/product-category/anti-heat" },
        { n:"08", t:"Anti-Humidity", d:"Moisture isolation", href:"/product-category/anti-humidity" },
        { n:"09", t:"Anti-Bacteria", d:"Facility surfaces", href:"/product-category/anti-bacteria" },
        { n:"10", t:"Cabinets & Hoses", d:"Reels, housing, hoses", href:"/product-category/cabinets" },
        { n:"11", t:"Accessories", d:"Valves, gauges, fittings", href:"/product-category/accessories" },
        { n:"12", t:"Service Center", d:"3000m² facility", href:"/industrial-service-center" },
      ],
      cta:"View All Products",
    },
    global: {
      eyebrow:"GLOBAL FOOTPRINT", h:"Built in Egypt. Trusted worldwide.",
      p:"Manufacturing in Alexandria. Operations in Cairo, Athens, London, Dubai, Kuwait, and Paris. Halon Group serves fire protection markets across three continents.",
      locs:["Egypt","Greece / EU","United Kingdom","UAE","Kuwait","France","Libya"],
      note:"Factory · New Borg El Arab, Alexandria — 500M EGP investment · Target: 70,000 tons/year",
    },
    certs: {
      eyebrow:"CERTIFICATIONS", h:"Every standard earned. Every market covered.",
      items:["UL","ISO 9001","ISO 14001","ISO 45001","ISO 7165:2017","CE","GMP","NIS","Civil Protection"],
      cta:"View All Certificates",
    },
    cta: {
      eyebrow:"START YOUR PROJECT",
      h:"Request fire protection. Today.",
      p:"Quote requests, agency partnerships, service center visits, product specifications — the Halon Group team responds.",
      b1:"Request Quote", b2:"Agency Request",
    },
  },
  ar: {
    brand: "هالون جروب",
    sub: "حلول إطفاء حريق متقدمة لكل احتياج",
    cta1: "استعرض المنتجات", cta2: "مركز الخدمة",
    scenes: [
      { n:"٠٠", kicker:"الخطر", h:"كل حريق تبدأ قصته قبل اللهب.", p:"وعي المخاطر وسهولة الوصول وجاهزية الضغط والاستجابة الصحيحة هي الطبقة الأولى من الحماية الصناعية من الحريق." },
      { n:"٠١", kicker:"التصنيع", h:"٣٠ إلى ٤٥ طناً من الحماية. كل يوم.", p:"مصنع هالون جروب في برج العرب الجديدة ينتج مساحيق إطفاء معتمدة ومواد سلامة بكميات صناعية يومياً." },
      { n:"٠٢", kicker:"الاستجابة", h:"لحظة انحناء الخرطوم وتدفق البودرة.", p:"عند إعلان حالة الحريق، كل مكون يتفاعل — اتجاه الخرطوم، تصريف الضغط، مسار البودرة، سرعة الفوهة." },
      { n:"٠٣", kicker:"الخدمة", h:"الأنظمة المصانة تفوق المركبة.", p:"مركز خدمة ٣٠٠٠م²: فحص وإعادة تعبئة واختبار ضغط وتقارير تقنية وقطع غيار أصلية وسيارات صيانة ميدانية." },
      { n:"٠٤", kicker:"الثقة", h:"تسع شهادات. ثلاث قارات.", p:"UL و ISO 9001 وISO 14001 وISO 45001 وCE وGMP وNIS والحماية المدنية — محققة على أرض المصنع ومُعتمدة دولياً." },
    ],
    proof: [
      { v:"٣٠–٤٥ط", l:"إنتاج يومي" }, { v:"٣٠٠٠م²", l:"مركز الخدمة" },
      { v:"UL", l:"مسحوق معتمد" }, { v:"EU/GR", l:"فرع أوروبا" },
    ],
    products: {
      eyebrow:"منظومة المنتجات", h:"منصة واحدة. اثنتا عشرة عائلة.",
      p:"من مسحوق ABC الجاف إلى أنظمة إخماد FM200 — كل منتج هالون يتصل بشبكة حماية متكاملة.",
      items:[
        { n:"٠١", t:"مسحوق كيميائي جاف", d:"مسحوق ABC معتمد UL", href:"/product-category/dry-chemical-powder" },
        { n:"٠٢", t:"طفايات الحريق", d:"محمولة وصناعية", href:"/product-category/fire-extinguisher" },
        { n:"٠٣", t:"مواد مقاومة للحريق", d:"الأسطح والمنشآت", href:"/product-category/fire-retardant" },
        { n:"٠٤", t:"مركزات الرغوة", d:"المخاطر البتروكيماوية", href:"/product-category/foam-concentrates" },
        { n:"٠٥", t:"مضخات الحريق", d:"أنظمة كهربائية وديزل", href:"/product-category/fire-pumps" },
        { n:"٠٦", t:"أنظمة الإخماد", d:"FM200 وCO2 والرشاشات", href:"/product-category/suppression-systems" },
        { n:"٠٧", t:"مقاومة الحرارة", d:"حماية حرارية", href:"/product-category/anti-heat" },
        { n:"٠٨", t:"مقاومة الرطوبة", d:"عزل الرطوبة", href:"/product-category/anti-humidity" },
        { n:"٠٩", t:"مضادات البكتيريا", d:"أسطح المنشآت", href:"/product-category/anti-bacteria" },
        { n:"١٠", t:"خزائن وخراطيم", d:"بكرات وخزائن", href:"/product-category/cabinets" },
        { n:"١١", t:"الملحقات", d:"صمامات وعدادات وتوصيلات", href:"/product-category/accessories" },
        { n:"١٢", t:"مركز الخدمة", d:"منشأة ٣٠٠٠م²", href:"/industrial-service-center" },
      ],
      cta:"استعرض كل المنتجات",
    },
    global: {
      eyebrow:"الانتشار العالمي", h:"صنع في مصر. موثوق عالمياً.",
      p:"تصنيع في الإسكندرية. عمليات في القاهرة وأثينا ولندن ودبي والكويت وباريس. هالون جروب تخدم أسواق الحماية عبر ثلاث قارات.",
      locs:["مصر","اليونان / الاتحاد الأوروبي","المملكة المتحدة","الإمارات","الكويت","فرنسا","ليبيا"],
      note:"المصنع · برج العرب الجديدة، الإسكندرية — استثمار ٥٠٠ مليون جنيه · الطاقة المستهدفة: ٧٠٬٠٠٠ طن/سنة",
    },
    certs: {
      eyebrow:"الشهادات", h:"كل معيار محقق. كل سوق مغطى.",
      items:["UL","ISO 9001","ISO 14001","ISO 45001","ISO 7165:2017","CE","GMP","NIS","الحماية المدنية"],
      cta:"عرض كل الشهادات",
    },
    cta: {
      eyebrow:"ابدأ مشروعك",
      h:"اطلب حماية من الحريق. اليوم.",
      p:"طلبات أسعار، شراكات وكالة، زيارات مركز الخدمة، مواصفات المنتجات — فريق هالون جروب يرد.",
      b1:"طلب عرض سعر", b2:"طلب وكالة",
    },
  },
};

/* ─── SVG extinguisher (fully parametric) ──────── */
function Extinguisher({
  p,        // scroll 0→1
  powder,   // 0→1 powder intensity
}: {
  p: number;
  powder: number;
}) {
  const tilt   = -18 + p * 44;             // body tilt
  const gaugeR = -50 + p * 160;            // gauge needle
  const hoseT  = p;                         // hose curve param

  // Hose path: from valve (cx 160,cy 88) curves to nozzle that sweeps down-right
  const hx1 = 160 + hoseT * 80;
  const hy1 = 88  + hoseT * 140;
  const hx2 = 160 + hoseT * 180;
  const hy2 = 88  + hoseT * 60;
  const nozzleX = 160 + hoseT * 240;
  const nozzleY = 88  + hoseT * 100;
  const hosePath = `M160,88 C${hx1},${hy1} ${hx2},${hy2} ${nozzleX},${nozzleY}`;

  // Powder cone tip = nozzle end
  const coneAngle = Math.atan2(nozzleY - hy2, nozzleX - hx2);
  const coneRad   = (coneAngle * 180) / Math.PI;

  return (
    <g transform={`rotate(${tilt}, 160, 280)`}>
      {/* ── body cylinder ── */}
      <defs>
        <linearGradient id="bodyGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor="#1a1a1a"/>
          <stop offset="30%"  stopColor="#2e2e2e"/>
          <stop offset="60%"  stopColor="#383838"/>
          <stop offset="100%" stopColor="#141414"/>
        </linearGradient>
        <linearGradient id="topGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor="#111"/>
          <stop offset="50%"  stopColor="#222"/>
          <stop offset="100%" stopColor="#0a0a0a"/>
        </linearGradient>
        <linearGradient id="rimGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#fad612"/>
          <stop offset="100%" stopColor="#c9a800"/>
        </linearGradient>
        <radialGradient id="glowGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="rgba(250,214,18,0.22)"/>
          <stop offset="100%" stopColor="rgba(250,214,18,0)"/>
        </radialGradient>
        <filter id="powderBlur">
          <feGaussianBlur stdDeviation="6"/>
        </filter>
        <filter id="softGlow">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <clipPath id="bodyClip">
          <rect x="120" y="130" width="80" height="320" rx="40"/>
        </clipPath>
      </defs>

      {/* glow aura */}
      <ellipse cx="160" cy="280" rx="90" ry="180" fill="url(#glowGrad)" opacity={0.4 + p * 0.3}/>

      {/* body shadow */}
      <ellipse cx="175" cy="460" rx="55" ry="12" fill="rgba(0,0,0,0.5)" filter="url(#powderBlur)"/>

      {/* bottom cap */}
      <ellipse cx="160" cy="450" rx="40" ry="14" fill="url(#topGrad)"/>
      <rect x="120" y="130" width="80" height="320" rx="40" fill="url(#bodyGrad)"/>

      {/* hazard band */}
      <rect x="120" y="340" width="80" height="28" fill="#fad612" clipPath="url(#bodyClip)"/>
      <rect x="120" y="340" width="80" height="28" fill="url(#bodyGrad)" opacity="0.35" clipPath="url(#bodyClip)"/>

      {/* scanline texture */}
      {Array.from({length:18}).map((_,i)=>(
        <line key={i} x1="120" y1={138+i*17} x2="200" y2={138+i*17}
          stroke="rgba(255,255,255,0.04)" strokeWidth="1" clipPath="url(#bodyClip)"/>
      ))}

      {/* label text */}
      <text x="160" y="290" textAnchor="middle" fill="rgba(255,255,255,0.85)"
        fontSize="11" fontWeight="800" fontFamily="Arial" letterSpacing="4">HALON</text>
      <text x="160" y="306" textAnchor="middle" fill="rgba(250,214,18,0.7)"
        fontSize="7" fontWeight="700" fontFamily="Arial" letterSpacing="3">FIRE SAFETY</text>

      {/* top cap */}
      <ellipse cx="160" cy="130" rx="40" ry="14" fill="url(#topGrad)"/>

      {/* neck */}
      <rect x="148" y="96" width="24" height="38" rx="4" fill="#1c1c1c"/>
      <rect x="148" y="96" width="24" height="38" rx="4" fill="none" stroke="rgba(250,214,18,0.4)" strokeWidth="1"/>

      {/* rim/crown */}
      <rect x="138" y="88" width="44" height="14" rx="3" fill="url(#rimGrad)"/>

      {/* handle arch */}
      <path d="M152,80 Q160,44 168,80" fill="none" stroke="#333" strokeWidth="9" strokeLinecap="round"/>
      <path d="M152,80 Q160,44 168,80" fill="none" stroke="#fad612" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>

      {/* trigger lever */}
      <path d="M148,82 L130,72 L126,76 L144,88 Z" fill="#2a2a2a" stroke="#fad612" strokeWidth="0.8"/>

      {/* ── pressure gauge ── */}
      <g transform="translate(200, 200)">
        <circle cx="0" cy="0" r="26" fill="#111" stroke="#fad612" strokeWidth="1.5"/>
        <circle cx="0" cy="0" r="22" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>
        {/* tick marks */}
        {Array.from({length:9}).map((_,i) => {
          const a = (-130 + i*32.5) * Math.PI/180;
          return <line key={i}
            x1={Math.cos(a)*16} y1={Math.sin(a)*16}
            x2={Math.cos(a)*20} y2={Math.sin(a)*20}
            stroke="rgba(255,255,255,0.3)" strokeWidth="1.2"/>;
        })}
        {/* danger zone arc */}
        <path d="M 16,0 A 16,16 0 0,0 8,-13.8" fill="none" stroke="#c9251c" strokeWidth="4" opacity="0.8"/>
        {/* needle */}
        <line x1="0" y1="0" x2={Math.cos((gaugeR-90)*Math.PI/180)*14} y2={Math.sin((gaugeR-90)*Math.PI/180)*14}
          stroke="#fad612" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="0" cy="0" r="3" fill="#fad612"/>
        <text x="0" y="32" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="5" fontFamily="Arial">BAR</text>
      </g>

      {/* ── hose ── */}
      <path d={hosePath} fill="none" stroke="#1a1a1a" strokeWidth="11" strokeLinecap="round"/>
      <path d={hosePath} fill="none" stroke="#2a2a2a" strokeWidth="8" strokeLinecap="round"/>
      <path d={hosePath} fill="none" stroke="rgba(250,214,18,0.15)" strokeWidth="2" strokeLinecap="round" strokeDasharray="8 6"/>

      {/* nozzle */}
      <g transform={`translate(${nozzleX},${nozzleY}) rotate(${coneRad})`}>
        <rect x="-6" y="-5" width="18" height="10" rx="3" fill="#222" stroke="#444" strokeWidth="0.8"/>
        <rect x="10" y="-7" width="8" height="14" rx="2" fill="#1a1a1a"/>
      </g>

      {/* ── powder discharge ── */}
      {powder > 0.01 && (
        <g transform={`translate(${nozzleX},${nozzleY}) rotate(${coneRad})`} opacity={powder}>
          {/* cone body */}
          <path d="M12,0 L120,-52 L130,0 L120,52 Z"
            fill="url(#powderGradDef)" filter="url(#powderBlur)" opacity={0.85}/>
          {/* sharp leading edge */}
          <path d="M12,0 L110,-38 L110,38 Z"
            fill="rgba(255,255,255,0.55)" filter="url(#powderBlur)" opacity={0.7}/>
          {/* particles */}
          {Array.from({length:18}).map((_,i) => {
            const px = 20 + Math.sin(i*0.9)*15 + i*6.5;
            const py = (i%2===0?-1:1) * (4 + (i%5)*8);
            return <circle key={i} cx={px} cy={py} r={2.5+i%3}
              fill="rgba(255,255,255,0.9)" opacity={0.9 - i*0.04}/>;
          })}
          {/* wide cloud */}
          <ellipse cx="90" cy="0" rx="55" ry="42"
            fill="rgba(255,255,255,0.18)" filter="url(#powderBlur)"/>
          <defs>
            <linearGradient id="powderGradDef" x1="0" y1="0.5" x2="1" y2="0.5">
              <stop offset="0%"  stopColor="rgba(255,255,255,0.9)"/>
              <stop offset="60%" stopColor="rgba(255,255,255,0.45)"/>
              <stop offset="100%" stopColor="rgba(255,255,255,0)"/>
            </linearGradient>
          </defs>
        </g>
      )}

      {/* ── floating particles (always at low opacity, full at powder) ── */}
      <g opacity={0.15 + powder * 0.85}>
        {[
          {cx:220,cy:160,r:4,dy:-40},{cx:240,cy:200,r:3,dy:-55},{cx:215,cy:230,r:5,dy:-35},
          {cx:250,cy:170,r:2.5,dy:-50},{cx:235,cy:250,r:4,dy:-30},{cx:210,cy:190,r:3,dy:-45},
        ].map((pt,i) => (
          <circle key={i} cx={pt.cx} cy={pt.cy} r={pt.r} fill="rgba(255,255,255,0.8)"
            style={{
              animation: `floatUp${i%3} ${1.4+i*0.3}s linear infinite`,
              animationDelay: `${i*0.22}s`,
            }}/>
        ))}
      </g>
    </g>
  );
}

/* ─── main component ───────────────────────────── */
export default function ExtinguisherScrollScene() {
  const { lang } = useLanguage();
  const t = T[lang];

  const containerRef  = useRef<HTMLDivElement>(null);
  const stickyRef     = useRef<HTMLDivElement>(null);
  const [p, setP]     = useState(0);         // 0→1 overall scroll progress
  const rafRef        = useRef(0);

  const update = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const rect  = el.getBoundingClientRect();
    const total = el.offsetHeight - window.innerHeight;
    const next  = Math.min(1, Math.max(0, -rect.top / Math.max(total, 1)));
    setP(next);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  /* scene index: scenes occupy the first 80% of scroll */
  const SCENES     = t.scenes.length;
  const sceneP     = Math.min(1, p / 0.8);
  const sceneIdx   = Math.min(SCENES - 1, Math.floor(sceneP * SCENES));
  const scene      = t.scenes[sceneIdx];

  /* powder active in scene 02 (response) */
  const powderP    = sceneIdx === 2
    ? Math.sin(((sceneP - 2/SCENES) / (1/SCENES)) * Math.PI)
    : sceneIdx === 3 ? 0.3 : 0;

  /* extinguisher world position: translates & rotates across scenes */
  const extX   = [-8, -5, 12, 8, 0][sceneIdx] + (p * 4);  // vw offset
  const extY   = [0,  -3, 6,  2, -2][sceneIdx];            // vh offset
  const extS   = [1, 1.04, 1.12, 1.06, 1][sceneIdx];       // scale

  /* copy fade: each scene has its own in/out */
  const sceneLocal = (sceneP * SCENES) - sceneIdx;          // 0→1 within scene
  const copyO = Math.min(1, sceneLocal * 4) * Math.min(1, (1-sceneLocal)*4 + (sceneIdx===SCENES-1?99:0));

  /* background tint per scene */
  const bgTints = [
    "radial-gradient(circle at 80% 20%, rgba(250,214,18,0.09),transparent 40%)",
    "radial-gradient(circle at 20% 60%, rgba(250,214,18,0.07),transparent 40%)",
    "radial-gradient(circle at 70% 50%, rgba(201,37,28,0.18),transparent 40%)",
    "radial-gradient(circle at 30% 40%, rgba(201,37,28,0.10),transparent 40%)",
    "radial-gradient(circle at 60% 30%, rgba(250,214,18,0.12),transparent 40%)",
  ];

  const cssVars = {
    "--p": p,
    "--powder": powderP,
    "--ext-x": `${extX}vw`,
    "--ext-y": `${extY}vh`,
    "--ext-s": extS,
    "--copy-o": copyO,
  } as CSSProperties;

  return (
    <div>
      {/* ═══════════════════════════════════════════
          CINEMATIC SCROLL SCENE
      ═══════════════════════════════════════════ */}
      <div
        ref={containerRef}
        className="cine-container"
        style={cssVars}
      >
        <div ref={stickyRef} className="cine-sticky">

          {/* ── animated background ── */}
          <div className="cine-bg">
            <div className="cine-grid"/>
            <div className="cine-bg-tint" style={{background: bgTints[sceneIdx]}}/>
            {/* scanlines */}
            <div className="cine-scanlines"/>
            {/* hazard stripe — top */}
            <div className="cine-hazard top"/>
            {/* hazard stripe — bottom */}
            <div className="cine-hazard bot"/>
          </div>

          {/* ── copy panel ── */}
          <div className="cine-copy" style={{opacity: copyO}}>
            <div className="cine-scene-label">
              <span className="cine-n">{scene.n}</span>
              <span className="cine-slash">/</span>
              <span className="cine-kicker">{scene.kicker}</span>
            </div>
            <h1 className="cine-h1">{scene.h}</h1>
            <p  className="cine-p">{scene.p}</p>
            <div className="cine-actions">
              <Link href="/our-products"             className="cine-btn primary">{t.cta1}</Link>
              <Link href="/industrial-service-center" className="cine-btn secondary">{t.cta2}</Link>
            </div>
          </div>

          {/* ── extinguisher stage ── */}
          <div className="cine-stage">
            <div className="cine-ext-wrap">
              {/* orbit rings */}
              <div className="cine-ring r1"/>
              <div className="cine-ring r2"/>
              <div className="cine-ring r3"/>
              {/* tech label chips */}
              <div className="cine-chip chip-tl">
                <b>PRESSURE</b><small>{Math.round(40 + p * 60)} BAR</small>
              </div>
              <div className="cine-chip chip-br">
                <b>STATUS</b><small>{powderP > 0.1 ? "DISCHARGE" : "STANDBY"}</small>
              </div>
              {/* SVG extinguisher */}
              <svg
                className="cine-svg"
                viewBox="0 0 320 560"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{overflow:"visible"}}
              >
                <Extinguisher p={p} powder={powderP}/>
              </svg>
            </div>
          </div>

          {/* ── progress rail ── */}
          <div className="cine-rail">
            {t.scenes.map((_,i) => (
              <button
                key={i}
                type="button"
                className={`cine-rail-dot${i===sceneIdx?" active":""}`}
                aria-label={`Scene ${i+1}`}
              />
            ))}
          </div>

          {/* ── progress bar ── */}
          <div className="cine-progress-bar">
            <div className="cine-progress-fill" style={{width:`${p*100}%`}}/>
          </div>

          {/* ── hero brand (visible only at p=0) ── */}
          <div className="cine-brand" style={{opacity: Math.max(0, 1 - p*8)}}>
            <span className="cine-brand-name">{t.brand}</span>
            <span className="cine-brand-sub">{t.sub}</span>
          </div>

          {/* ── scroll hint ── */}
          <div className="cine-scroll-hint" style={{opacity: Math.max(0, 1 - p*12)}}>
            <div className="cine-scroll-mouse"><div className="cine-scroll-wheel"/></div>
            <span>SCROLL</span>
          </div>
        </div>

        {/* scrollable height */}
        <div className="cine-spacer"/>
      </div>

      {/* ═══════════════════════════════════════════
          PROOF STRIP
      ═══════════════════════════════════════════ */}
      <section className="hs-proof">
        {t.proof.map((item) => (
          <div key={item.l} className="hs-proof-item">
            <strong>{item.v}</strong>
            <span>{item.l}</span>
          </div>
        ))}
      </section>

      {/* ═══════════════════════════════════════════
          PRODUCT ECOSYSTEM
      ═══════════════════════════════════════════ */}
      <section className="hs-section hs-products-section">
        <div className="hs-section-intro">
          <p className="hs-eyebrow">{t.products.eyebrow}</p>
          <h2 className="hs-section-h">{t.products.h}</h2>
          <p className="hs-section-p">{t.products.p}</p>
        </div>
        <div className="hs-grid-12">
          {t.products.items.map((item) => (
            <Link href={item.href} key={item.n} className="hs-prod-card">
              <span className="hs-prod-n">{item.n}</span>
              <h3 className="hs-prod-t">{item.t}</h3>
              <p  className="hs-prod-d">{item.d}</p>
              <span className="hs-prod-arrow">→</span>
            </Link>
          ))}
        </div>
        <div className="hs-section-cta-row">
          <Link href="/our-products" className="cine-btn primary">{t.products.cta}</Link>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          GLOBAL FOOTPRINT
      ═══════════════════════════════════════════ */}
      <section className="hs-section hs-global-section">
        <div className="hs-global-layout">
          <div className="hs-global-copy">
            <p className="hs-eyebrow">{t.global.eyebrow}</p>
            <h2 className="hs-section-h">{t.global.h}</h2>
            <p  className="hs-section-p">{t.global.p}</p>
            <div className="hs-locs">
              {t.global.locs.map(l => <span key={l} className="hs-loc-tag">{l}</span>)}
            </div>
            <p className="hs-factory-note">{t.global.note}</p>
          </div>
          <div className="hs-globe-visual">
            <div className="hs-globe-ring r1"/>
            <div className="hs-globe-ring r2"/>
            <div className="hs-globe-ring r3"/>
            <div className="hs-globe-core"><b>HALON</b><span>GROUP</span></div>
            {[
              {t:"18%",l:"22%",label:"EGY"},{t:"28%",l:"62%",label:"GR"},
              {t:"14%",l:"76%",label:"UK"},{t:"44%",l:"72%",label:"UAE"},
              {t:"38%",l:"58%",label:"KW"},{t:"22%",l:"48%",label:"FR"},
              {t:"52%",l:"30%",label:"LY"},
            ].map(d => (
              <div key={d.label} className="hs-globe-dot" style={{top:d.t,left:d.l}}>
                <div className="hs-globe-pulse"/>
                <span>{d.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          CERTIFICATIONS
      ═══════════════════════════════════════════ */}
      <section className="hs-section hs-certs-section">
        <div className="hs-section-intro">
          <p className="hs-eyebrow">{t.certs.eyebrow}</p>
          <h2 className="hs-section-h">{t.certs.h}</h2>
        </div>
        <div className="hs-cert-row">
          {t.certs.items.map(c => (
            <div key={c} className="hs-cert-badge"><span>{c}</span></div>
          ))}
        </div>
        <div className="hs-section-cta-row">
          <Link href="/certificates" className="cine-btn secondary">{t.certs.cta}</Link>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FINAL CTA
      ═══════════════════════════════════════════ */}
      <section className="hs-cta-section">
        <div className="hs-cta-glow"/>
        <div className="hs-cta-content">
          <p className="hs-eyebrow">{t.cta.eyebrow}</p>
          <h2 className="hs-cta-h">{t.cta.h}</h2>
          <p  className="hs-section-p">{t.cta.p}</p>
          <div className="hs-cta-actions">
            <Link href="/contact-us"           className="cine-btn primary">{t.cta.b1}</Link>
            <Link href="/agency-request-form"  className="cine-btn secondary">{t.cta.b2}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
