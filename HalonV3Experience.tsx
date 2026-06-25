// File: components/home/HalonV3Experience.tsx
"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { useLanguage } from "@/components/i18n/LanguageProvider";

const dictionary = {
  en: {
    heroKicker: "Halon Group for Industry LLC",
    heroTitleA: "From",
    heroTitleB: "fire risk",
    heroTitleC: "to industrial control.",
    heroLead:
      "A manufacturing-grade fire protection company built around extinguishing powder, anti-fire materials, service readiness, certification, and international expansion.",
    products: "Explore Products",
    service: "Service Center",
    facts: [
      ["30-45", "tons daily production capacity"],
      ["3000m²", "industrial safety service center"],
      ["UL", "American powder certification"],
      ["EU", "registered branch in Greece"],
    ],
    scenes: [
      {
        step: "00 / Risk",
        title: "Every safety story starts before the flame.",
        text:
          "The first layer is understanding the facility risk, equipment access, pressure readiness, and the correct extinguishing response.",
        core: "Risk Layer",
        nodes: [
          ["Hazard", "Early fire-risk awareness."],
          ["Access", "Equipment must be reachable."],
          ["Pressure", "Systems must be ready."],
          ["Response", "Action must be immediate."],
        ],
      },
      {
        step: "01 / Manufacturing",
        title: "Halon turns local manufacturing into fire-control products.",
        text:
          "The factory story is not a background detail. It is the proof behind the product range and the company’s industrial credibility.",
        core: "Manufacturing",
        nodes: [
          ["Factory", "New Borg El Arab capability."],
          ["Powder", "Fire extinguishing materials."],
          ["Scale", "30 to 45 tons daily."],
          ["Growth", "Future annual expansion."],
        ],
      },
      {
        step: "02 / Service",
        title: "Protection continues after the product is delivered.",
        text:
          "Inspection, refilling, pressure testing, reports, spare parts, and mobile maintenance turn products into a maintained safety system.",
        core: "Service Center",
        nodes: [
          ["Inspect", "Equipment condition checks."],
          ["Refill", "Powder, CO2, foam support."],
          ["Report", "Technical documentation."],
          ["Mobile", "Field service readiness."],
        ],
      },
      {
        step: "03 / Trust",
        title: "Certification turns the system into trust.",
        text:
          "UL, ISO, CE, GMP, NIS, Civil Protection, and the European branch complete the industrial B2B message.",
        core: "Certified Trust",
        nodes: [
          ["UL", "American certification."],
          ["ISO", "9001, 14001, 45001."],
          ["EU", "Greece branch."],
          ["Global", "Regional offices."],
        ],
      },
    ],
    productTitle: "A complete fire-safety ecosystem, not random products.",
    productCards: [
      ["01", "Dry Chemical Fire Powder", "Locally manufactured fire extinguishing powder for multiple fire classes."],
      ["02", "Fire Retardant", "Natural-origin liquid and paste protection for wood, concrete, gypsum, metal, and paper."],
      ["03", "Anti-Bacteria", "Eco-friendly antibacterial and antifungal protection for water, soil, storage, and surfaces."],
      ["04", "Anti-Humidity", "Moisture isolation system for walls and buildings in humid environments."],
      ["05", "Anti-Heat", "Thermal protection for tanks, roofs, and internal wall surfaces."],
      ["06", "Industrial Service Center", "Maintenance, refilling, testing, reports, spare parts, and mobile field service."],
    ],
  },
  ar: {
    heroKicker: "هالون جروب للصناعة",
    heroTitleA: "من",
    heroTitleB: "خطر الحريق",
    heroTitleC: "إلى نظام حماية صناعي.",
    heroLead:
      "شركة حماية وإطفاء ذات طابع صناعي تعتمد على تصنيع بودرة الإطفاء، مواد مقاومة الحريق، مركز صيانة، شهادات اعتماد، وتوسع دولي.",
    products: "استعرض المنتجات",
    service: "مركز الخدمة",
    facts: [
      ["30-45", "طن قدرة إنتاج يومية"],
      ["3000م²", "مركز صيانة أمن صناعي"],
      ["UL", "اعتماد أمريكي لبودرة الإطفاء"],
      ["EU", "فرع مسجل داخل اليونان"],
    ],
    scenes: [
      {
        step: "00 / الخطر",
        title: "قصة الحماية تبدأ قبل ظهور اللهب.",
        text:
          "أول طبقة هي فهم خطر المنشأة، سهولة الوصول للمعدات، جاهزية الضغط، واختيار طبقة الإطفاء المناسبة.",
        core: "طبقة الخطر",
        nodes: [
          ["خطر", "قراءة مبكرة لاحتمالات الحريق."],
          ["وصول", "المعدات لازم تكون في المتناول."],
          ["ضغط", "الأنظمة لازم تكون جاهزة."],
          ["استجابة", "التصرف لازم يكون فوري."],
        ],
      },
      {
        step: "01 / التصنيع",
        title: "هالون تحول التصنيع المحلي إلى منتجات إطفاء حقيقية.",
        text:
          "قصة المصنع ليست تفصيلة جانبية. هي الدليل خلف المنتجات ومصدر الثقة الصناعية للشركة.",
        core: "التصنيع",
        nodes: [
          ["مصنع", "قدرة إنتاج في برج العرب."],
          ["بودرة", "مواد إطفاء ومقاومة حريق."],
          ["طاقة", "30 إلى 45 طن يوميًا."],
          ["توسع", "زيادة سنوية مستهدفة."],
        ],
      },
      {
        step: "02 / الخدمة",
        title: "الحماية لا تنتهي عند تسليم المنتج.",
        text:
          "الفحص، إعادة التعبئة، اختبار الضغط، التقارير، قطع الغيار، والصيانة المتنقلة تحول المنتج إلى نظام أمان مستمر.",
        core: "مركز الخدمة",
        nodes: [
          ["فحص", "متابعة حالة معدات الإطفاء."],
          ["تعبئة", "بودرة، CO2، وفوم."],
          ["تقرير", "توثيق فني واضح."],
          ["ميداني", "صيانة في موقع العميل."],
        ],
      },
      {
        step: "03 / الثقة",
        title: "الشهادات تحول النظام إلى ثقة.",
        text:
          "اعتمادات UL و ISO و CE و GMP و NIS والحماية المدنية والفرع الأوروبي يكملوا صورة الشركة ككيان صناعي موثوق.",
        core: "ثقة معتمدة",
        nodes: [
          ["UL", "اعتماد أمريكي."],
          ["ISO", "9001 و14001 و45001."],
          ["EU", "فرع اليونان."],
          ["عالمي", "مكاتب إقليمية ودولية."],
        ],
      },
    ],
    productTitle: "منظومة حماية كاملة، مش مجرد منتجات متفرقة.",
    productCards: [
      ["01", "بودرة إطفاء حريق", "بودرة إطفاء مصنعة محليًا للتعامل مع فئات مختلفة من الحرائق."],
      ["02", "مقاوم حريق", "مواد سائلة ومعجون طبيعي لحماية الخشب والخرسانة والجبس والمعادن والورق."],
      ["03", "مضاد بكتيريا", "حلول صديقة للبيئة ضد البكتيريا والفطريات للمياه والتربة والمخازن والأسطح."],
      ["04", "مضاد رطوبة", "نظام عزل للرطوبة في الجدران والمباني داخل البيئات الرطبة."],
      ["05", "مضاد حرارة", "حماية حرارية للخزانات والأسطح والحوائط الداخلية."],
      ["06", "مركز الخدمة الصناعي", "صيانة، تعبئة، اختبار ضغط، تقارير، قطع غيار، وخدمة ميدانية."],
    ],
  },
};

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function SystemVisual({
  p,
  core,
  nodes,
}: {
  p: number;
  core: string;
  nodes: string[][];
}) {
  const style = { "--p": p.toFixed(4) } as CSSProperties;

  return (
    <div className="v3-experience-stage" style={style}>
      <div className="v3-scan" />
      <div className="v3-orbit o1" />
      <div className="v3-orbit o2" />
      <div className="v3-orbit o3" />

      <div className="v3-flow f1" />
      <div className="v3-flow f2" />
      <div className="v3-flow f3" />
      <div className="v3-flow f4" />

      <div className="v3-core">
        <span>{core}</span>
      </div>

      <div className="v3-cylinder" />

      <div className="v3-node n1">
        <b>{nodes[0][0]}</b>
        <small>{nodes[0][1]}</small>
      </div>

      <div className="v3-node n2">
        <b>{nodes[1][0]}</b>
        <small>{nodes[1][1]}</small>
      </div>

      <div className="v3-node n3">
        <b>{nodes[2][0]}</b>
        <small>{nodes[2][1]}</small>
      </div>

      <div className="v3-node n4">
        <b>{nodes[3][0]}</b>
        <small>{nodes[3][1]}</small>
      </div>

      <div className="v3-hazard" />
    </div>
  );
}

export default function HalonV3Experience() {
  const { lang } = useLanguage();
  const content = dictionary[lang];

  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let frame = 0;

    const update = () => {
      const rect = section.getBoundingClientRect();
      const total = section.offsetHeight - window.innerHeight;
      const next = clamp(-rect.top / Math.max(total, 1), 0, 1);
      setProgress(next);
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const activeIndex = Math.min(
    content.scenes.length - 1,
    Math.floor(progress * content.scenes.length)
  );

  const activeScene = content.scenes[activeIndex];

  const storyStyle = useMemo(
    () => ({ "--p": progress.toFixed(4) } as CSSProperties),
    [progress]
  );

  return (
    <main className="v3-shell">
      <section className="v3-hero">
        <div className="v3-copy">
          <p className="v3-kicker">{content.heroKicker}</p>

          <h1 className="v3-title">
            {content.heroTitleA} <span>{content.heroTitleB}</span>{" "}
            {content.heroTitleC}
          </h1>

          <p className="v3-lead">{content.heroLead}</p>

          <div className="v3-actions">
            <Link href="/our-products" className="v3-btn">
              {content.products}
            </Link>
            <Link href="/industrial-service-center" className="v3-btn secondary">
              {content.service}
            </Link>
          </div>
        </div>

        <div className="v3-visual" style={{ "--p": "0.25" } as CSSProperties}>
          <SystemVisual p={0.25} core="HALON SYSTEM" nodes={[
            ["Factory", "Manufacturing identity."],
            ["Powder", "Fire extinguishing material."],
            ["Service", "Maintenance workflow."],
            ["Certified", "Industrial trust."],
          ]} />
        </div>
      </section>

      <section className="v3-proof">
        {content.facts.map((fact) => (
          <article key={fact[1]}>
            <strong>{fact[0]}</strong>
            <span>{fact[1]}</span>
          </article>
        ))}
      </section>

      <section ref={sectionRef} className="v3-experience" style={storyStyle}>
        <div className="v3-experience-sticky">
          <div className="v3-copy">
            <p className="v3-kicker">{activeScene.step}</p>
            <h2 className="v3-title">{activeScene.title}</h2>
            <p className="v3-lead">{activeScene.text}</p>

            <div className="v3-progress">
              <span />
            </div>
          </div>

          <SystemVisual
            p={progress}
            core={activeScene.core}
            nodes={activeScene.nodes}
          />
        </div>

        <div className="v3-rail">
          {content.scenes.map((_, index) => (
            <span key={index} className={index === activeIndex ? "active" : ""} />
          ))}
        </div>
      </section>

      <section className="v3-section">
        <p className="v3-kicker">Product Ecosystem</p>
        <h2 className="v3-section-title">{content.productTitle}</h2>

        <div className="v3-grid">
          {content.productCards.map((card) => (
            <article key={card[0]} className="v3-card">
              <span>{card[0]}</span>
              <h3>{card[1]}</h3>
              <p>{card[2]}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
