import Link from "next/link";
import { FileText, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import ClosingCtaSection from "@/components/ClosingCtaSection";
import Footer from "@/components/Footer";
import { newsAndEventsData, resourcesPageData } from "@/data/fuwavitaData";

export default function ResourcesPage() {
  const { header, reportsAndPolicies, galleryImages } = resourcesPageData;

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

      {/* 2. REPORTS & POLICIES (Anchor: /resources#reports) */}
      <section
        id="reports"
        className="scroll-mt-28 w-full bg-white py-20 lg:py-28"
      >
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center justify-center gap-2 text-sm font-bold text-[#102532]/80 mb-3">
              <span className="text-fuwa-blue font-black tracking-tighter">//</span>
              <span>Reports & Policies</span>
            </div>

            <h2 className="font-logo text-3xl sm:text-4xl lg:text-[44px] font-black text-[#102532] leading-[1.12]">
              Accountability, Safeguarding &{" "}
              <span className="text-fuwa-blue">Publications</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {reportsAndPolicies.map((doc) => {
              const iconStyle =
                doc.accent === "gold"
                  ? "bg-fuwa-gold text-[#102532]"
                  : doc.accent === "deep"
                  ? "bg-fuwa-blue-deep text-white"
                  : "bg-fuwa-blue text-white";

              return (
                <div
                  key={doc.title}
                  className="bg-[#F4F8FA] rounded-xl p-7 sm:p-8 flex flex-col justify-between"
                >
                  <div className="flex items-start gap-5 mb-6">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${iconStyle}`}
                    >
                      <FileText className="w-6 h-6" />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold uppercase tracking-wider mb-1.5">
                        <span className="text-fuwa-blue">{doc.category}</span>
                        <span className="text-[#102532]/40">•</span>
                        <span className="text-fuwa-gold-hover">{doc.year}</span>
                      </div>

                      <h3 className="font-logo text-xl sm:text-2xl font-extrabold text-[#102532] leading-snug mb-2.5">
                        {doc.title}
                      </h3>

                      <p className="text-sm text-[#102532]/75 leading-relaxed">
                        {doc.detail}
                      </p>
                    </div>
                  </div>

                  <div className="pl-[68px]">
                    <Link
                      href="/contact#contact-us"
                      className="inline-flex items-center gap-1.5 text-xs font-logo font-extrabold uppercase tracking-wider text-fuwa-blue hover:text-fuwa-blue-dark transition-colors"
                    >
                      <span>Request Official Copy</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. NEWS, EVENTS & GALLERY (Anchor: /resources#news-events) */}
      <section
        id="news-events"
        className="scroll-mt-28 w-full bg-[#F4F8FA] py-20 lg:py-28"
      >
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
          {/* News & Events Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center justify-center gap-2 text-sm font-bold text-[#102532]/80 mb-3">
              <span className="text-fuwa-blue font-black tracking-tighter">//</span>
              <span>News & Events</span>
            </div>

            <h2 className="font-logo text-3xl sm:text-4xl lg:text-[44px] font-black text-[#102532] leading-[1.12]">
              Recent Updates &{" "}
              <span className="text-fuwa-blue">Community Events</span>
            </h2>
          </div>

          {/* 3 Compact News Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
            {newsAndEventsData.map((item) => (
              <Link
                key={item.slug}
                href={`/impact/${item.slug}`}
                className="bg-white rounded-xl p-4 flex flex-col group transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="aspect-[16/10] rounded-lg overflow-hidden bg-fuwa-surface">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>

                <div className="pt-5 pb-2 px-2">
                  <div className="flex items-center justify-between gap-2 text-xs font-extrabold uppercase tracking-wider mb-2">
                    <span className="text-fuwa-blue">{item.category}</span>
                    <span className="text-fuwa-gold-hover">{item.date}</span>
                  </div>

                  <h3 className="font-logo text-xl font-extrabold text-[#102532] group-hover:text-fuwa-blue transition-colors leading-snug mb-2">
                    {item.title}
                  </h3>

                  <p className="text-sm text-[#102532]/70 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* Photo Gallery Subsection */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center justify-center gap-2 text-sm font-bold text-[#102532]/80 mb-3">
              <span className="text-fuwa-blue font-black tracking-tighter">//</span>
              <span>Photo Gallery</span>
            </div>

            <h3 className="font-logo text-3xl sm:text-4xl font-black text-[#102532] leading-[1.12]">
              Moments of{" "}
              <span className="text-fuwa-blue">Joy, Learning & Leadership</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {galleryImages.map((photo, idx) => (
              <figure
                key={idx}
                className={`${photo.span} bg-white rounded-xl p-3 flex flex-col`}
              >
                <div className="aspect-[16/10] rounded-lg overflow-hidden bg-fuwa-surface">
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="pt-3 pb-1 px-1 text-xs sm:text-sm font-bold text-[#102532]/80">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CLOSING CTA */}
      <ClosingCtaSection
        eyebrow="Stay Connected"
        titleStart="Want to Collaborate"
        titleHighlight="or Request Reports?"
        description="Reach out for institutional reports, media inquiries, or community partnership opportunities across Tanzania."
        primaryCta={{ label: "Contact Our Team", href: "/contact#contact-us" }}
        secondaryCta={{ label: "Support Our Work", href: "/contact#support" }}
      />

      <Footer />
    </div>
  );
}