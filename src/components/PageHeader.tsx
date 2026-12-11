interface PageHeaderProps {
  eyebrow: string;
  titleStart: string;
  titleHighlight: string;
  description: string;
  images: {
    main: string;
    topSide: string;
    bottomSide: string;
  };
}

export default function PageHeader({
  eyebrow,
  titleStart,
  titleHighlight,
  description,
  images,
}: PageHeaderProps) {
  return (
    <section className="relative w-full bg-fuwa-blue text-white pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
      {/* Decorative Background Brand Shapes */}
      <div
        aria-hidden="true"
        className="w-80 h-80 rounded-full bg-fuwa-gold/15 -top-24 -left-24 absolute pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="w-[440px] h-[440px] rounded-full bg-fuwa-blue-deep/45 -bottom-36 right-0 absolute pointer-events-none"
      />

      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* LEFT COLUMN: Page Title & Intro */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 bg-white/15 text-fuwa-gold text-xs sm:text-sm font-extrabold uppercase tracking-wider px-4 py-2 rounded-full mb-6">
              <span>//</span>
              <span>{eyebrow}</span>
            </div>

            <h1 className="font-logo text-4xl sm:text-5xl lg:text-[52px] font-black text-white leading-[1.08] mb-6">
              {titleStart}{" "}
              <span className="text-fuwa-gold">{titleHighlight}</span>
            </h1>

            <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-xl">
              {description}
            </p>
          </div>

          {/* RIGHT COLUMN: Joyful 3-Photo Layered Collage */}
          <div className="lg:col-span-6">
            <div className="relative max-w-[560px] mx-auto py-6 px-4 sm:px-8">
              {/* Top-Right Gold Circle & Bottom-Left Deep Blue Block */}
              <div
                aria-hidden="true"
                className="w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-fuwa-gold absolute top-0 right-1 sm:right-4 z-0"
              />
              <div
                aria-hidden="true"
                className="w-28 h-28 rounded-2xl bg-fuwa-blue-deep -rotate-12 absolute bottom-4 left-2 sm:left-4 z-0"
              />

              {/* PHOTO 1: Main Centerpiece Photo */}
              <div className="relative z-10 w-[80%] mx-auto aspect-[4/3] rounded-2xl overflow-hidden bg-fuwa-blue-dark ring-8 ring-white/20">
                <img
                  src={images.main}
                  alt={eyebrow}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* PHOTO 2: Floating Top-Left Accent Photo (Gold Ring) */}
              <div className="relative z-20 w-[38%] aspect-[4/3] rounded-2xl overflow-hidden bg-fuwa-blue-dark ring-4 sm:ring-[6px] ring-fuwa-gold -mt-44 sm:-mt-56 mr-auto">
                <img
                  src={images.topSide}
                  alt={`${eyebrow} highlight`}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* PHOTO 3: Overlapping Bottom-Right Photo (Deep Blue Ring) */}
              <div className="relative z-20 w-[44%] aspect-[4/3] rounded-2xl overflow-hidden bg-fuwa-blue-dark ring-4 sm:ring-[6px] ring-fuwa-blue-deep mt-20 sm:mt-24 ml-auto">
                <img
                  src={images.bottomSide}
                  alt={`${eyebrow} community`}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Bottom-Left Joyful Color Pill Accents */}
              <div
                aria-hidden="true"
                className="flex items-center gap-2 absolute bottom-2 left-6 sm:left-12 z-20"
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