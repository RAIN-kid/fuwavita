import Link from "next/link";
import { Award, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import ClosingCtaSection from "@/components/ClosingCtaSection";
import Footer from "@/components/Footer";
import { impactPageData } from "@/data/fuwavitaData";

export default function ImpactPage() {
  const { header, outcomeMetrics, awards, stories } = impactPageData;

  return (
    <div className="min-h-screen w-full overflow-x-clip">
      <Navbar />

      {/* 1. Reception Banner */}
      <PageHeader
        eyebrow={header.eyebrow}
        titleStart={header.titleStart}
        titleHighlight={header.titleHighlight}
        description={header.description}
        images={header.images}
      />

      {/* 2. IMPACT & OUTCOMES AT A GLANCE (Anchor: /impact#glance) */}
      <section
        id="glance"
        className="scroll-mt-28 w-full bg-white py-20 lg:py-28"
      >
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
          {/* Top Split: Intro + 2 Joyful Photos */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-16">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-[#102532]/80 mb-3">
                <span className="text-fuwa-blue font-black tracking-tighter">//</span>
                <span>Impact & Outcomes</span>
              </div>

              <h2 className="font-logo text-3xl sm:text-4xl lg:text-[44px] font-black text-[#102532] leading-[1.12] mb-5">
                Measurable Change{" "}
                <span className="text-fuwa-blue">Across Communities</span>
              </h2>

              <p className="text-base text-[#102532]/75 leading-relaxed">
                Every number represents a woman launching a business, a Deaf child communicating safely at home and school, or a leader stepping forward to shape her community.
              </p>
            </div>

            {/* 2 Staggered Joyful Photos */}
            <div className="lg:col-span-6">
              <div className="relative">
                <div className="w-[82%] aspect-[16/9.5] rounded-xl overflow-hidden bg-[#F4F8FA]">
                  <img
                    src="/hero-fuwavita.webp"
                    alt="FUWAVITA members celebrating impact"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-[46%] aspect-[16/10] rounded-xl overflow-hidden bg-[#F4F8FA] ring-8 ring-white -mt-16 ml-auto relative z-10">
                  <img
                    src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=85&w=700"
                    alt="Empowered woman entrepreneur smiling"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 6 Colorful Metric Blocks (Zero Borders, Zero Shadows) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {outcomeMetrics.map((item) => {
              const cardBg =
                item.accent === "gold"
                  ? "bg-fuwa-gold text-[#102532]"
                  : item.accent === "deep"
                  ? "bg-fuwa-blue-deep text-white"
                  : "bg-[#F4F8FA] text-[#102532]";

              const numberColor =
                item.accent === "gold"
                  ? "text-[#102532]"
                  : item.accent === "deep"
                  ? "text-fuwa-gold"
                  : "text-fuwa-blue";

              const subColor =
                item.accent === "deep" ? "text-white/80" : "text-[#102532]/75";

              return (
                <div
                  key={item.label}
                  className={`${cardBg} rounded-xl p-7 sm:p-8 flex flex-col justify-between`}
                >
                  <div>
                    <span
                      className={`font-logo text-4xl sm:text-5xl font-black block mb-2 ${numberColor}`}
                    >
                      {item.number}
                    </span>
                    <h3 className="font-logo text-xl font-extrabold mb-2">
                      {item.label}
                    </h3>
                    <p className={`text-sm leading-relaxed ${subColor}`}>
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. AWARDS & RECOGNITION (Vibrant FUWAVITA Blue + Gold Section, Anchor: /impact#awards) */}
      <section
        id="awards"
        className="scroll-mt-28 w-full bg-fuwa-blue text-white py-20 lg:py-28 relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="w-80 h-80 rounded-full bg-fuwa-gold/15 absolute -top-24 -right-24 pointer-events-none"
        />

        <div className="max-w-[1360px] mx-auto px-6 sm:px-10 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center justify-center gap-2 text-sm font-bold text-white/90 mb-3">
              <span className="text-fuwa-gold font-black tracking-tighter">//</span>
              <span>Awards & Recognition</span>
            </div>

            <h2 className="font-logo text-3xl sm:text-4xl lg:text-[44px] font-black text-white leading-[1.12]">
              Honours &{" "}
              <span className="text-fuwa-gold">Institutional Milestones</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {awards.map((award) => (
              <div
                key={award.title}
                className="bg-fuwa-blue-deep/85 rounded-xl p-7 sm:p-8 flex items-start gap-5"
              >
                <div className="w-12 h-12 rounded-xl bg-fuwa-gold text-[#102532] flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6" />
                </div>

                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-fuwa-gold block mb-1">
                    {award.year} • {award.issuer}
                  </span>
                  <h3 className="font-logo text-xl sm:text-2xl font-extrabold text-white leading-snug mb-2.5">
                    {award.title}
                  </h3>
                  <p className="text-sm text-white/80 leading-relaxed">
                    {award.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. STORIES & CASE STUDIES (Compact Clickable Cards, Anchor: /impact#stories) */}
      <section
        id="stories"
        className="scroll-mt-28 w-full bg-[#F4F8FA] py-20 lg:py-28"
      >
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center justify-center gap-2 text-sm font-bold text-[#102532]/80 mb-3">
              <span className="text-fuwa-blue font-black tracking-tighter">//</span>
              <span>Stories of Change</span>
            </div>

            <h2 className="font-logo text-3xl sm:text-4xl lg:text-[44px] font-black text-[#102532] leading-[1.12]">
              Case Studies &{" "}
              <span className="text-fuwa-blue">Community Voices</span>
            </h2>
          </div>

          {/* 3 Compact Clickable Story Cards (Full Story Opens on /impact/[slug]) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stories.map((story) => (
              <Link
                key={story.slug}
                href={`/impact/${story.slug}`}
                className="bg-white rounded-xl p-4 flex flex-col group transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-[16/10] rounded-lg overflow-hidden bg-fuwa-surface">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />

                  <span
                    aria-hidden="true"
                    className="w-9 h-9 rounded-lg bg-white group-hover:bg-fuwa-gold text-[#102532] flex items-center justify-center absolute top-3 right-3 transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                <div className="pt-5 pb-2 px-2">
                  <div className="flex items-center justify-between gap-3 text-xs font-extrabold uppercase tracking-wider mb-2.5">
                    <span className="text-fuwa-blue">{story.category}</span>
                    <span className="text-fuwa-gold-hover">{story.date}</span>
                  </div>

                  <h3 className="font-logo text-xl sm:text-2xl font-extrabold text-[#102532] group-hover:text-fuwa-blue transition-colors leading-snug mb-2.5">
                    {story.title}
                  </h3>

                  <p className="text-sm text-[#102532]/70 leading-relaxed">
                    {story.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CLOSING CTA */}
      <ClosingCtaSection
        eyebrow="Multiply Impact"
        titleStart="Partner With Us to"
        titleHighlight="Scale Lasting Change."
        description="Support women-led businesses, Sign Language education, and child safeguarding across communities in Tanzania."
        primaryCta={{ label: "Partner With Us", href: "/contact#partner" }}
        secondaryCta={{ label: "Support Our Work", href: "/contact#support" }}
      />

      <Footer />
    </div>
  );
}