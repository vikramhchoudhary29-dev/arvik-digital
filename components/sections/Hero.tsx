"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { createWhatsAppLink, quoteMessage } from "@/lib/whatsapp";

import { useId } from "react";
import styles from "./HeroLogo.module.css";

const markWidth = 620;
const markHeight = 470;
const pieces = [
  { metal: "gold", points: [[250, 16], [294, 93], [104, 455], [16, 455]] },
  { metal: "steel", points: [[312, 123], [454, 378], [492, 455], [413, 455], [271, 198]] },
  { metal: "steel", points: [[454, 378], [527, 239], [605, 239], [492, 455]] },
  { metal: "gold", points: [[216, 305], [302, 305], [293, 309], [373, 455], [349, 455], [302, 372], [280, 341], [265, 326], [248, 317], [230, 314], [209, 315]] },
  { metal: "gold", points: [[202, 377], [202, 385], [180, 400], [202, 415], [202, 423], [171, 400]] },
  { metal: "gold", points: [[235, 367], [241, 369], [218, 432], [212, 430]] },
  { metal: "gold", points: [[251, 377], [282, 400], [251, 423], [251, 415], [273, 400], [251, 385]] },
];

function HeroLogo() {
  const maskId = useId();

  return (
    <div className={styles.scene} role="img" aria-label="Arvik Digital AV logo">
      <div className={styles.mark} aria-hidden="true">
        {["front", "back"].map((side) => (
          <svg
            key={side}
            className={side === "front" ? styles.front : styles.back}
            viewBox={`0 0 ${markWidth} ${markHeight}`}
          >
            <defs>
              <clipPath id={`${maskId}-${side}`}>
                {pieces.map(({ points }, index) => (
                  <polygon key={index} points={points.map((point) => point.join(",")).join(" ")} />
                ))}
              </clipPath>
            </defs>
            <image
              href="/arvik-hero-mark.webp"
              width={markWidth}
              height={markHeight}
              clipPath={`url(#${maskId}-${side})`}
            />
          </svg>
        ))}
        {pieces.flatMap(({ metal, points }, pieceIndex) =>
          points.map(([x, y], edgeIndex) => {
            const [nextX, nextY] = points[(edgeIndex + 1) % points.length];
            const dx = nextX - x;
            const dy = nextY - y;

            return (
              <span
                key={`${pieceIndex}-${edgeIndex}`}
                className={`${styles.edge} ${styles[metal]}`}
                style={{
                  left: `${(x / markWidth) * 100}%`,
                  top: `${(y / markHeight) * 100}%`,
                  width: `${(Math.hypot(dx, dy) / markWidth) * 100}%`,
                  transform: `translateZ(calc(var(--depth) / -2)) rotateZ(${Math.atan2(dy, dx)}rad) rotateX(90deg)`,
                }}
              />
            );
          })
        )}
      </div>
    </div>
  );
}



export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-32 hero-grid">
      <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-yellow-500/20 blur-[150px]" />
      <div className="absolute right-0 top-32 h-[420px] w-[420px] rounded-full bg-yellow-300/10 blur-[120px]" />
      <div className="absolute bottom-0 left-0 h-[420px] w-[420px] rounded-full bg-white/5 blur-[120px]" />

      <div className="container relative grid min-h-[calc(100vh-120px)] items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-yellow-400/25 bg-yellow-400/10 px-4 py-2 text-sm text-yellow-200">
            <Sparkles size={16} />
            Premium Web Development Agency
          </div>

          <h1 className="max-w-4xl text-5xl font-black leading-[1.03] tracking-tight md:text-7xl">
            Building Digital Experiences That{" "}
            <span className="gold-text">Drive Business Growth</span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-300 md:text-xl">
            Custom Websites • Web Applications • AI Solutions • Branding •
            Digital Marketing
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href={createWhatsAppLink(quoteMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-yellow-300 to-yellow-600 px-7 py-4 font-bold text-black shadow-2xl shadow-yellow-500/25 transition hover:scale-105"
            >
              Start Your Project
              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </a>

            <a
              href="#portfolio"
              className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-7 py-4 font-bold text-white backdrop-blur-xl transition hover:border-yellow-400/40 hover:text-yellow-300"
            >
              View Portfolio
            </a>
          </div>
        </div>
        <HeroLogo />
      </div>
    </section>
  );
}
