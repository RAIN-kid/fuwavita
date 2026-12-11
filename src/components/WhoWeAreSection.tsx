"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { homepageProofPoints, whoWeAreTeaser } from "@/data/fuwavitaData";

function CountUpNumber({
  target,
  suffix = "",
}: {
  target: number;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let animationFrameId: number;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          const duration = 1400;
          const startTime = performance.now();

          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));

            if (progress < 1) {
              animationFrameId = requestAnimationFrame(animate);
            } else {
              setCount(target);
            }
          };

          cancelAnimationFrame(animationFrameId);
          animationFrameId = requestAnimationFrame(animate);
        } else {
          cancelAnimationFrame(animationFrameId);
          setCount(0);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(element);

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
    };
  }, [target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function WhoWeAreSection() {
  return (
    <section id="who-we-are" className="w-full bg-white py-20 lg:py-28">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* LEFT COLUMN: 4-Image Asymmetrical Collage Matching Screenshot */}
          <div className="lg:col-span-6 relative max-w-[560px] mx-auto w-full">
            {/* Top-Left FUWAVITA Blue Curved Accent Frame */}
            <div
              aria-hidden="true"
              className="absolute -top-3 -left-3 w-[56%] h-[46%] rounded-tl-[64px] rounded-tr-xl rounded-bl-xl bg-fuwa-blue z-0"
            />

            {/* Bottom-Right Deep Blue Curved Accent Frame */}
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -right-3 w-[56%] h-[44%] rounded-br-[64px] rounded-tr-xl rounded-bl-xl bg-fuwa-blue-deep z-0"
            />

            {/* Decorative Sparkles on Bottom-Left (Matching Screenshot) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 80 80"
              className="w-16 h-16 text-fuwa-blue absolute -bottom-5 -left-4 z-20 pointer-events-none"
              fill="currentColor"
            >
              <path d="M44 10 C45 28, 50 33, 68 34 C50 35, 45 40, 44 58 C43 40, 38 35, 20 34 C38 33, 43 28, 44 10 Z" />
              <path d="M14 44 C14.5 52, 17 54.5, 25 55 C17 55.5, 14.5 58, 14 66 C13.5 58, 11 55.5, 3 55 C11 54.5, 13.5 52, 14 44 Z" />
              <circle cx="24" cy="70" r="3" />
            </svg>

            {/* 2-Row Asymmetrical Grid */}
            <div className="relative z-10 space-y-3.5">
              {/* Top Row: Wide Left + Tall Narrow Right */}
              <div className="grid grid-cols-12 gap-3.5 items-end">
                <div className="col-span-7 aspect-[4/3.6] rounded-tl-[56px] rounded-tr-lg rounded-bl-lg rounded-br-lg overflow-hidden bg-fuwa-surface">
                  <img
                    src={whoWeAreTeaser.collageImages.topLeft}
                    alt="FUWAVITA women entrepreneurs working together"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="col-span-5 aspect-[3/3.9] rounded-tr-[56px] rounded-tl-lg rounded-bl-lg rounded-br-lg overflow-hidden bg-fuwa-surface">
                  <img
                    src={whoWeAreTeaser.collageImages.topRight}
                    alt="FUWAVITA leadership and advocacy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Bottom Row: Narrow Left + Wide Right */}
              <div className="grid grid-cols-12 gap-3.5 items-start">
                <div className="col-span-5 aspect-[3/3.4] rounded-lg overflow-hidden bg-fuwa-surface">
                  <img
                    src={whoWeAreTeaser.collageImages.bottomLeft}
                    alt="Vocational skills and small business enterprise"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="col-span-7 aspect-[4/3.2] rounded-br-[56px] rounded-tl-lg rounded-tr-lg rounded-bl-lg overflow-hidden bg-fuwa-surface">
                  <img
                    src={whoWeAreTeaser.collageImages.bottomRight}
                    alt="Sign language learning and community training"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Center Circular Seal Badge at Intersection */}
              <div className="absolute top-[52%] left-[54%] -translate-x-1/2 -translate-y-1/2 z-20">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-fuwa-blue border-4 border-white flex items-center justify-center p-1.5">
                  <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                    <defs>
                      <path
                        id="fuwaCirclePath"
                        d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                      />
                    </defs>
                    <text
                      fill="#FFFFFF"
                      fontSize="8.2"
                      fontWeight="800"
                      letterSpacing="1.6"
                    >
                      <textPath href="#fuwaCirclePath" startOffset="0%">
                        {whoWeAreTeaser.badgeText}
                      </textPath>
                    </text>
                    <circle cx="50" cy="50" r="14" fill="#102532" />
                    <circle cx="50" cy="50" r="5" fill="#F2C94C" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Editorial Narrative, 3 Metrics, Signature & Learn More */}
          <div className="lg:col-span-6 relative">
            {/* Faint Oversized Watermark Text Behind Heading */}
            <span
              aria-hidden="true"
              className="hidden sm:block font-logo text-6xl lg:text-7xl font-black uppercase tracking-wider text-[#102532]/[0.035] select-none pointer-events-none absolute -top-7 left-0"
            >
              ABOUT US
            </span>

            {/* Eyebrow with // */}
            <div className="relative z-10 flex items-center gap-2 text-sm font-bold text-[#102532]/80 mb-3">
              <span className="text-fuwa-blue font-black tracking-tighter">//</span>
              <span>{whoWeAreTeaser.eyebrow}</span>
            </div>

            {/* Two-Tone Heading */}
            <h2 className="relative z-10 font-logo text-3xl sm:text-4xl lg:text-[44px] font-black text-[#102532] leading-[1.12] mb-5">
              {whoWeAreTeaser.headlineStart}{" "}
              <span className="text-fuwa-blue">{whoWeAreTeaser.headlineHighlight}</span>
            </h2>

            {/* Supporting Paragraph */}
            <p className="text-sm sm:text-base text-[#102532]/75 leading-relaxed mb-8">
              {whoWeAreTeaser.description}
            </p>

            {/* 3 Metrics Row with Vertical Dividers & Auto Re-Counting */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 py-5 border-y border-[#102532]/10 mb-8">
              {homepageProofPoints.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`${
                    idx !== 0 ? "border-l border-[#102532]/12 pl-4 sm:pl-6" : ""
                  }`}
                >
                  <div className="font-logo text-2xl sm:text-4xl font-black text-fuwa-blue leading-none mb-1.5">
                    <CountUpNumber target={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-[#102532]/70">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Bottom Row: Founder Signature & Learn More Button */}
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div>
                <p className="font-[family-name:var(--font-signature)] text-3xl sm:text-4xl font-bold text-[#102532] leading-none mb-1">
                  {whoWeAreTeaser.founderName}
                </p>
                <p className="text-xs sm:text-sm text-[#102532]/70 font-medium">
                  {whoWeAreTeaser.founderName}{" "}
                  <span className="text-fuwa-blue mx-1">•</span>{" "}
                  {whoWeAreTeaser.founderTitle}
                </p>
              </div>

              <Link
                href={whoWeAreTeaser.ctaHref}
                className="bg-fuwa-blue hover:bg-fuwa-blue-dark text-white font-logo text-sm font-extrabold px-7 py-3.5 rounded-lg transition"
              >
                {whoWeAreTeaser.ctaLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}