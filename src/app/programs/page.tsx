import Link from "next/link";
import {
  ArrowRight,
  Ear,
  Users,
  Accessibility,
  CheckCircle2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import ClosingCtaSection from "@/components/ClosingCtaSection";
import Footer from "@/components/Footer";
import {
  focusAreasData,
  ourApproachSteps,
  programsPageData,
} from "@/data/fuwavitaData";

export default function ProgramsPage() {
  const { header } = programsPageData;
  const stepIcons = [Ear, Users, Accessibility, CheckCircle2];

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

      {/* 2. PROGRAMU ZOTE SITA — Muundo Uleule wa Homepage (Zero Borders, Zero Shadows) */}
      <section
        id="pillars"
        className="scroll-mt-28 w-full bg-[#F4F8FA] py-20 lg:py-28"
      >
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center justify-center gap-2 text-sm font-bold text-[#102532]/80 mb-3">
              <span className="text-fuwa-blue font-black tracking-tighter">//</span>
              <span>Our Areas of Focus</span>
            </div>

            <h2 className="font-logo text-3xl sm:text-4xl lg:text-[44px] font-black text-[#102532] leading-[1.12]">
              All Six{" "}
              <span className="text-fuwa-blue">Programme Pillars</span>
            </h2>
          </div>

          {/* 6 Clean Clickable Cards Matching Homepage 1:1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {focusAreasData.map((pillar) => (
              <Link
                key={pillar.slug}
                href={`/programs/${pillar.slug}`}
                className="bg-white rounded-xl p-4 flex flex-col justify-between group transition-transform duration-300 hover:-translate-y-1"
              >
                <div>
                  {/* Image with Floating Circular Action Button */}
                  <div className="relative">
                    <div className="aspect-[16/11] rounded-lg overflow-hidden bg-fuwa-surface">
                      <img
                        src={pillar.image}
                        alt={pillar.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                    </div>

                    <span
                      aria-hidden="true"
                      className="w-11 h-11 rounded-full bg-fuwa-blue group-hover:bg-fuwa-blue-dark text-white ring-4 ring-white flex items-center justify-center absolute -bottom-5 right-5 transition-colors"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Card Text Content */}
                  <div className="pt-8 pb-3 px-2">
                    <h3 className="font-logo text-xl sm:text-2xl font-extrabold text-[#102532] group-hover:text-fuwa-blue transition-colors leading-snug">
                      {pillar.title}
                    </h3>

                    <div className="w-full h-px bg-[#102532]/10 my-4" />

                    <p className="text-sm text-[#102532]/70 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OUR APPROACH (Anchor: /programs#approach) */}
      <section
        id="approach"
        className="scroll-mt-28 w-full bg-white py-20 lg:py-28"
      >
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 relative">
          <span
            aria-hidden="true"
            className="hidden sm:block font-logo text-6xl lg:text-[80px] font-black uppercase tracking-widest text-[#102532]/[0.03] select-none pointer-events-none text-center w-full absolute -top-8 left-0"
          >
            WORK PROCESS
          </span>

          <div className="relative z-10 text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center justify-center gap-2 text-sm font-bold text-[#102532]/80 mb-3">
              <span className="text-fuwa-blue font-black tracking-tighter">//</span>
              <span>Our Approach</span>
            </div>

            <h2 className="font-logo text-3xl sm:text-4xl lg:text-[44px] font-black text-[#102532] leading-[1.12]">
              Our Proven{" "}
              <span className="text-fuwa-blue">Delivery Process</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-6">
            {ourApproachSteps.map((item, idx) => {
              const IconComponent = stepIcons[idx % stepIcons.length];
              const isLast = idx === ourApproachSteps.length - 1;

              return (
                <div
                  key={item.step}
                  className="relative flex flex-col items-center text-center"
                >
                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="hidden lg:block absolute top-10 left-[calc(50%+64px)] right-[calc(-50%+52px)] h-[1.5px] bg-[#102532]/20"
                    />
                  )}

                  <div className="relative inline-flex items-center justify-center mb-6">
                    <div className="w-20 h-20 rounded-full bg-fuwa-blue text-white flex items-center justify-center">
                      <IconComponent className="w-9 h-9 stroke-[1.75]" />
                    </div>

                    <span className="w-8 h-8 rounded-full bg-[#102532] text-white font-logo text-xs font-extrabold flex items-center justify-center absolute top-1/2 -right-3.5 -translate-y-1/2">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="font-logo text-xl font-extrabold text-[#102532] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#102532]/65 leading-relaxed max-w-[235px]">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CLOSING CTA */}
      <ClosingCtaSection
        eyebrow="Take Action"
        titleStart="Explore Our Active"
        titleHighlight="2026 Initiatives."
        description="See how our six programme pillars come to life across communities in Tanzania or partner with us to scale them."
        primaryCta={{ label: "View Active Projects", href: "/projects" }}
        secondaryCta={{ label: "Partner With Us", href: "/contact#partner" }}
      />

      <Footer />
    </div>
  );
}