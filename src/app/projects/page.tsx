import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import Footer from "@/components/Footer";
import { projects2026, projectsPageData } from "@/data/fuwavitaData";

export default function ProjectsPage() {
  const { header, pastProjectsArchive } = projectsPageData;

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

      {/* 2. ALL 2026 ACTIVE PROJECTS — Exact Homepage 3-Column Card Size & Style */}
      <section
        id="active"
        className="scroll-mt-28 w-full bg-[#F4F8FA] py-20 lg:py-28"
      >
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center justify-center gap-2 text-sm font-bold text-[#102532]/80 mb-3">
              <span className="text-fuwa-blue font-black tracking-tighter">//</span>
              <span>Active Portfolio</span>
            </div>

            <h2 className="font-logo text-3xl sm:text-4xl lg:text-[44px] font-black text-[#102532] leading-[1.12]">
              All 2026{" "}
              <span className="text-fuwa-blue">Active Projects</span>
            </h2>
          </div>

          {/* 3-Column Compact Cards Matching Homepage 1:1 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects2026.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="bg-white rounded-xl p-4 flex flex-col group transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-[16/10] rounded-lg overflow-hidden bg-fuwa-surface">
                  <img
                    src={project.image}
                    alt={project.title}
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
                    <span className="text-fuwa-blue">{project.pillar}</span>
                    <span className="text-fuwa-gold-hover">{project.duration}</span>
                  </div>

                  <h3 className="font-logo text-xl sm:text-2xl font-extrabold text-[#102532] group-hover:text-fuwa-blue transition-colors leading-snug mb-2.5">
                    {project.title}
                  </h3>

                  <p className="text-sm text-[#102532]/70 leading-relaxed">
                    {project.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PAST PROJECTS & ARCHIVE — With Images & Clickable Cards */}
      <section
        id="archive"
        className="scroll-mt-28 w-full bg-white py-20 lg:py-28"
      >
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center justify-center gap-2 text-sm font-bold text-[#102532]/80 mb-3">
              <span className="text-fuwa-blue font-black tracking-tighter">//</span>
              <span>Track Record</span>
            </div>

            <h2 className="font-logo text-3xl sm:text-4xl lg:text-[44px] font-black text-[#102532] leading-[1.12]">
              Past Projects &{" "}
              <span className="text-fuwa-blue">Programme Archive</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pastProjectsArchive.map((item) => (
              <Link
                key={item.slug}
                href={`/projects/${item.slug}`}
                className="bg-[#F4F8FA] rounded-xl p-4 flex flex-col group transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-[16/10] rounded-lg overflow-hidden bg-white">
                  <img
                    src={item.image}
                    alt={item.title}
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
                    <span className="text-fuwa-blue">{item.pillar}</span>
                    <span className="text-fuwa-gold-hover">{item.duration}</span>
                  </div>

                  <h3 className="font-logo text-xl sm:text-2xl font-extrabold text-[#102532] group-hover:text-fuwa-blue transition-colors leading-snug mb-2.5">
                    {item.title}
                  </h3>

                  <p className="text-sm text-[#102532]/70 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. VIBRANT COLORFUL PARTNER CTA BAND (Joyful Photos + Brand Colors) */}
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
                <span>Co-Create Impact</span>
              </div>

              <h2 className="font-logo text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-[1.1] mb-5">
                Have a Project Idea? Let’s{" "}
                <span className="text-fuwa-gold">Build It Together.</span>
              </h2>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed mb-8 max-w-xl">
                Join our growing network of funders, institutions, and community allies backing women, girls, and children with disabilities across Tanzania.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/contact#partner"
                  className="bg-fuwa-gold hover:bg-fuwa-gold-hover text-[#102532] font-logo text-sm font-extrabold uppercase tracking-wider px-8 py-4 rounded-lg transition"
                >
                  Partner With Us
                </Link>

                <Link
                  href="/contact#support"
                  className="bg-fuwa-blue-deep hover:bg-[#0D3645] text-white font-logo text-sm font-extrabold uppercase tracking-wider px-8 py-4 rounded-lg transition"
                >
                  Support Our Work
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
                      src="/hero-fuwavita.webp"
                      alt="FUWAVITA joyful women leaders"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="col-span-5 aspect-[3/4.3] rounded-xl overflow-hidden bg-fuwa-blue-dark">
                    <img
                      src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=85&w=700"
                      alt="Smiling entrepreneur in Tanzania"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}