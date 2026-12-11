import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import ClosingCtaSection from "@/components/ClosingCtaSection";
import Footer from "@/components/Footer";
import { impactPageData, newsAndEventsData } from "@/data/fuwavitaData";

const combinedStories = [
  ...impactPageData.stories,
  ...newsAndEventsData.map((item) => ({
    slug: item.slug,
    category: item.category,
    date: item.date,
    title: item.title,
    summary: item.summary,
    fullStory: item.fullStory || [item.summary],
    quote:
      item.quote ||
      "Disability is Not Inability — when communication and opportunity are accessible, women and girls lead lasting change.",
    image: item.image,
  })),
];

export function generateStaticParams() {
  return combinedStories.map((story) => ({
    slug: story.slug,
  }));
}

async function StoryContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = combinedStories.find((item) => item.slug === slug);

  if (!story) {
    notFound();
  }

  const moreStories = impactPageData.stories
    .filter((item) => item.slug !== slug)
    .slice(0, 3);

  return (
    <>
      {/* Top Blue Header */}
      <section className="w-full bg-fuwa-blue text-white pt-28 lg:pt-32 pb-16 lg:pb-20">
        <div className="max-w-[1040px] mx-auto px-6 sm:px-10">
          <Link
            href="/impact"
            className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-fuwa-gold hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Our Impact</span>
          </Link>

          <div className="flex items-center gap-4 text-xs font-extrabold uppercase tracking-wider mb-3">
            <span className="text-white/90">{story.category}</span>
            <span className="text-fuwa-gold">{story.date}</span>
          </div>

          <h1 className="font-logo text-3xl sm:text-5xl font-black text-white leading-[1.1]">
            {story.title}
          </h1>
        </div>
      </section>

      {/* Main Story Body */}
      <section className="w-full bg-white py-16 lg:py-24">
        <div className="max-w-[1040px] mx-auto px-6 sm:px-10">
          <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#F4F8FA] mb-12">
            <img
              src={story.image}
              alt={story.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="max-w-3xl space-y-5 text-base sm:text-lg text-[#102532]/80 leading-relaxed mb-10">
            {story.fullStory.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* Highlighted Quote Block */}
          <div className="max-w-3xl bg-[#F4F8FA] rounded-xl p-7 sm:p-9 mb-10">
            <p className="font-logo text-xl sm:text-2xl font-extrabold text-[#102532] leading-snug mb-3">
              “{story.quote}”
            </p>
            <span className="text-xs font-extrabold uppercase tracking-wider text-fuwa-blue">
              FUWAVITA Community Impact
            </span>
          </div>

          <Link
            href="/contact#support"
            className="inline-block bg-fuwa-blue hover:bg-fuwa-blue-dark text-white font-logo text-sm font-extrabold uppercase tracking-wider px-8 py-4 rounded-lg transition"
          >
            Support Stories Like This
          </Link>
        </div>
      </section>

      {/* Related Stories */}
      <section className="w-full bg-[#F4F8FA] py-16 lg:py-20">
        <div className="max-w-[1040px] mx-auto px-6 sm:px-10">
          <h3 className="font-logo text-2xl font-black text-[#102532] mb-8">
            More Stories of Change
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {moreStories.map((item) => (
              <Link
                key={item.slug}
                href={`/impact/${item.slug}`}
                className="bg-white rounded-xl p-4 group transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="aspect-[16/10] rounded-lg overflow-hidden mb-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-fuwa-blue block mb-1">
                  {item.category}
                </span>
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

export default function ImpactStoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="min-h-screen w-full overflow-x-clip">
      <Navbar />
      <Suspense fallback={<div className="min-h-screen bg-white pt-32" />}>
        <StoryContent params={params} />
      </Suspense>
      <ClosingCtaSection
        eyebrow="Multiply Impact"
        titleStart="Be Part of the"
        titleHighlight="Next Story of Change."
        description="Partner with FUWAVITA to support women-led businesses, Sign Language education, and child safeguarding across Tanzania."
        primaryCta={{ label: "Partner With Us", href: "/contact#partner" }}
        secondaryCta={{ label: "Support Our Work", href: "/contact#support" }}
      />
      <Footer />
    </div>
  );
}