import Link from "next/link";

interface ClosingCtaProps {
  eyebrow?: string;
  titleStart?: string;
  titleHighlight?: string;
  description?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  mainImage?: string;
  sideImage?: string;
}

export default function ClosingCtaSection({
  eyebrow = "Join Our Mission",
  titleStart = "Let Us Build a More",
  titleHighlight = "Inclusive Future Together.",
  description = "Partner with FUWAVITA to support rights, livelihoods, accessible communication, and leadership for women and girls with disabilities in Tanzania.",
  primaryCta = { label: "Partner With Us", href: "/contact#partner" },
  secondaryCta = { label: "Get Involved", href: "/contact#volunteer" },
  mainImage = "/hero-fuwavita.webp",
  sideImage = "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=85&w=700",
}: ClosingCtaProps) {
  return (
    <section className="w-full bg-fuwa-blue text-white py-20 lg:py-24 relative overflow-hidden">
      {/* Decorative Brand Color Shapes */}
      <div
        aria-hidden="true"
        className="w-72 h-72 rounded-full bg-fuwa-gold/20 absolute -top-24 -right-24 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="w-80 h-80 rounded-full bg-fuwa-blue-deep/50 absolute -bottom-28 -left-20 pointer-events-none"
      />

      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-fuwa-gold mb-3">
              <span>//</span>
              <span>{eyebrow}</span>
            </div>

            <h2 className="font-logo text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-[1.1] mb-5">
              {titleStart}{" "}
              <span className="text-fuwa-gold">{titleHighlight}</span>
            </h2>

            <p className="text-base sm:text-lg text-white/90 leading-relaxed mb-8 max-w-xl">
              {description}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href={primaryCta.href}
                className="bg-fuwa-gold hover:bg-fuwa-gold-hover text-[#102532] font-logo text-sm font-extrabold uppercase tracking-wider px-8 py-4 rounded-lg transition"
              >
                {primaryCta.label}
              </Link>

              <Link
                href={secondaryCta.href}
                className="bg-fuwa-blue-deep hover:bg-[#0D3645] text-white font-logo text-sm font-extrabold uppercase tracking-wider px-8 py-4 rounded-lg transition"
              >
                {secondaryCta.label}
              </Link>
            </div>
          </div>

          {/* Right Joyful Staggered Photos with Gold & Deep Blue Accents */}
          <div className="lg:col-span-6">
            <div className="relative max-w-[520px] mx-auto">
              <div
                aria-hidden="true"
                className="w-36 h-36 rounded-2xl bg-fuwa-gold absolute -top-3 -left-3 z-0"
              />
              <div
                aria-hidden="true"
                className="w-40 h-32 rounded-2xl bg-fuwa-blue-deep absolute -bottom-3 -right-3 z-0"
              />

              <div className="relative z-10 grid grid-cols-12 gap-3.5 items-center">
                <div className="col-span-7 aspect-[4/4.3] rounded-xl overflow-hidden bg-fuwa-blue-dark">
                  <img
                    src={mainImage}
                    alt="FUWAVITA joyful women leaders"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="col-span-5 aspect-[3/4.3] rounded-xl overflow-hidden bg-fuwa-blue-dark">
                  <img
                    src={sideImage}
                    alt="Smiling woman entrepreneur in Tanzania"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}