import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import PartnersGridSection from "@/components/PartnersGridSection";
import ClosingCtaSection from "@/components/ClosingCtaSection";
import Footer from "@/components/Footer";
import { focusAreasData, programsPageData } from "@/data/fuwavitaData";

export function generateStaticParams() {
  return focusAreasData.map((pillar) => ({
    slug: pillar.slug,
  }));
}

async function ProgrammeContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pillar = focusAreasData.find((item) => item.slug === slug);

  if (!pillar) {
    notFound();
  }

  const highlights = programsPageData.pillarHighlights[pillar.slug] || [];
  const otherPillars = focusAreasData
    .filter((item) => item.slug !== slug)
    .slice(0, 3);

  return (
    <>
      {/* Top Blue Reception Band */}
      <section className="w-full bg-fuwa-blue text-white pt-28 lg:pt-32 pb-16 lg:pb-20">
        <div className="max-w-[1160px] mx-auto px-6 sm:px-10">
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-fuwa-gold hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Programmes</span>
          </Link>

          <h1 className="font-logo text-3xl sm:text-5xl font-black text-white leading-[1.1] max-w-3xl">
            {pillar.title}
          </h1>
        </div>
      </section>

      {/* Main Content Body */}
      <section className="w-full bg-white py-16 lg:py-24">
        <div className="max-w-[1160px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6">
              <div className="aspect-[16/11] rounded-xl overflow-hidden bg-[#F4F8FA]">
                <img
                  src={pillar.image}
                  alt={pillar.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-[#102532]/80 mb-3">
                <span className="text-fuwa-blue font-black tracking-tighter">//</span>
                <span>Programme Overview</span>
              </div>

              <h2 className="font-logo text-2xl sm:text-3xl font-black text-[#102532] leading-snug mb-4">
                How We Create Lasting Change
              </h2>

              <p className="text-base text-[#102532]/80 leading-relaxed mb-8">
                {pillar.description}
              </p>

              {highlights.length > 0 && (
                <div className="bg-[#F4F8FA] rounded-xl p-6 sm:p-7 mb-8">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-fuwa-blue block mb-4">
                    KEY PROGRAMME ACTIVITIES
                  </span>
                  <ul className="space-y-3">
                    {highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm font-semibold text-[#102532]/85"
                      >
                        <Check className="w-4 h-4 text-fuwa-blue shrink-0 mt-1" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <Link
                href="/contact#partner"
                className="inline-block bg-fuwa-blue hover:bg-fuwa-blue-dark text-white font-logo text-sm font-extrabold uppercase tracking-wider px-8 py-4 rounded-lg transition"
              >
                Support This Programme
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related Programmes Strip */}
      <section className="w-full bg-[#F4F8FA] py-16 lg:py-20">
        <div className="max-w-[1160px] mx-auto px-6 sm:px-10">
          <h3 className="font-logo text-2xl font-black text-[#102532] mb-8">
            Explore Other Focus Areas
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherPillars.map((item) => (
              <Link
                key={item.slug}
                href={`/programs/${item.slug}`}
                className="bg-white rounded-xl p-4 group transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="aspect-[16/10] rounded-lg overflow-hidden mb-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <h4 className="font-logo text-lg font-extrabold text-[#102532] group-hover:text-fuwa-blue transition-colors">
                  {item.title}
                </h4>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default function ProgrammeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="min-h-screen w-full overflow-x-clip">
      <Navbar />
      <Suspense fallback={<div className="min-h-screen bg-white pt-32" />}>
        <ProgrammeContent params={params} />
      </Suspense>
      <PartnersGridSection />
      <ClosingCtaSection
        eyebrow="Take Action"
        titleStart="Support This"
        titleHighlight="Programme With Us."
        description="Partner with FUWAVITA to expand accessible training, Sign Language inclusion, and economic independence across Tanzania."
        primaryCta={{ label: "Partner With Us", href: "/contact#partner" }}
        secondaryCta={{ label: "Explore Projects", href: "/projects" }}
      />
      <Footer />
    </div>
  );
}