import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-full bg-fuwa-blue text-white pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
      {/* Decorative Soft Color Circles in Background */}
      <div
        aria-hidden="true"
        className="w-96 h-96 rounded-full bg-fuwa-gold/15 -top-24 -left-24 absolute pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="w-[460px] h-[460px] rounded-full bg-fuwa-blue-deep/45 -bottom-36 right-0 absolute pointer-events-none"
      />

      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* LEFT COLUMN: Unchanged Hero Content */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 bg-white/15 text-fuwa-gold text-xs sm:text-sm font-extrabold uppercase tracking-wider px-4 py-2 rounded-full mb-6">
              <span>//</span>
              <span>Disability is Not Inability</span>
            </div>

            <h1 className="font-logo text-4xl sm:text-5xl lg:text-[54px] font-black text-white leading-[1.08] mb-6">
              Empowering Women & Girls{" "}
              <span className="text-fuwa-gold">With Disabilities</span> to Lead
              & Thrive.
            </h1>

            <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-xl mb-9">
              FUWAVITA champions economic independence, Tanzanian Sign Language
              inclusion, child protection, and civic leadership for women, girls,
              and children with disabilities across Tanzania.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/programs"
                className="inline-flex items-center gap-2 bg-fuwa-gold hover:bg-fuwa-gold-hover text-[#102532] font-logo text-sm font-extrabold uppercase tracking-wider px-8 py-4 rounded-lg transition"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/about"
                className="inline-flex items-center justify-center bg-fuwa-blue-deep hover:bg-[#0B3540] text-white font-logo text-sm font-extrabold uppercase tracking-wider px-8 py-4 rounded-lg transition"
              >
                Learn About Us
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN: New Joyful Two-Photo Layered Showcase (Distinct from CTA) */}
          <div className="lg:col-span-6">
            <div className="relative max-w-[560px] mx-auto pt-4 pb-6 px-4 sm:px-6">
              {/* Top-Right Vibrant Gold & Deep Blue Geometric Accents */}
              <div
                aria-hidden="true"
                className="w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-fuwa-gold absolute -top-2 right-0 sm:right-2 z-0"
              />
              <div
                aria-hidden="true"
                className="w-28 h-28 rounded-2xl bg-fuwa-blue-deep rotate-12 absolute top-1/2 -left-1 z-0"
              />

              {/* PHOTO 1 (Primary Top-Right Tall/Landscape Frame) */}
              <div className="relative z-10 w-[84%] ml-auto aspect-[4/3] rounded-2xl overflow-hidden bg-fuwa-blue-dark ring-8 ring-white/20">
                <img
                  src="/hero-fuwavita.webp"
                  alt="FUWAVITA women leaders smiling together"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* PHOTO 2 (Secondary Overlapping Bottom-Left Frame with Gold Ring) */}
              <div className="relative z-20 w-[56%] mr-auto -mt-20 sm:-mt-24 aspect-[4/3] rounded-2xl overflow-hidden bg-fuwa-blue-dark ring-8 ring-fuwa-gold">
                <img
                  src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=85&w=800"
                  alt="Empowered Tanzanian woman entrepreneur smiling"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Bottom-Right Joyful Color Pill Accent */}
              <div
                aria-hidden="true"
                className="flex items-center gap-2 absolute bottom-2 right-4 sm:right-8 z-20"
              >
                <span className="w-4 h-4 rounded-full bg-fuwa-gold" />
                <span className="w-12 h-4 rounded-full bg-white" />
                <span className="w-4 h-4 rounded-full bg-fuwa-blue-deep" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}