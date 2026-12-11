import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import PartnersGridSection from "@/components/PartnersGridSection";
import ClosingCtaSection from "@/components/ClosingCtaSection";
import Footer from "@/components/Footer";
import { projects2026, projectsPageData } from "@/data/fuwavitaData";

const allProjects = [
  ...projects2026,
  ...projectsPageData.pastProjectsArchive,
];

export function generateStaticParams() {
  return allProjects.map((project) => ({
    slug: project.slug,
  }));
}

async function ProjectContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = allProjects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const otherProjects = allProjects
    .filter((item) => item.slug !== slug)
    .slice(0, 3);

  return (
    <>
      {/* Top Blue Header */}
      <section className="w-full bg-fuwa-blue text-white pt-28 lg:pt-32 pb-16 lg:pb-20">
        <div className="max-w-[1160px] mx-auto px-6 sm:px-10">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-fuwa-gold hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Projects</span>
          </Link>

          <div className="flex flex-wrap items-center gap-4 text-xs font-extrabold uppercase tracking-wider mb-3">
            <span className="text-white/90">{project.pillar}</span>
            <span className="text-fuwa-gold">{project.duration}</span>
          </div>

          <h1 className="font-logo text-3xl sm:text-5xl font-black text-white leading-[1.1] max-w-3xl">
            {project.title}
          </h1>
        </div>
      </section>

      {/* Main Content Body */}
      <section className="w-full bg-white py-16 lg:py-24">
        <div className="max-w-[1160px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6">
              <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#F4F8FA]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-[#102532]/80 mb-3">
                <span className="text-fuwa-blue font-black tracking-tighter">//</span>
                <span>Project Scope & Outcome</span>
              </div>

              <h2 className="font-logo text-2xl sm:text-3xl font-black text-[#102532] leading-snug mb-4">
                Delivering Practical Impact on the Ground
              </h2>

              <p className="text-base text-[#102532]/80 leading-relaxed mb-8">
                {project.summary}
              </p>

              <div className="bg-[#F4F8FA] rounded-xl p-6 sm:p-7 mb-8">
                <span className="text-xs font-extrabold uppercase tracking-widest text-fuwa-blue block mb-2">
                  IMPLEMENTING & FUNDING PARTNERS
                </span>
                <p className="font-logo text-lg font-extrabold text-[#102532]">
                  {project.partners}
                </p>
              </div>

              <Link
                href="/contact#partner"
                className="inline-block bg-fuwa-blue hover:bg-fuwa-blue-dark text-white font-logo text-sm font-extrabold uppercase tracking-wider px-8 py-4 rounded-lg transition"
              >
                Partner on This Initiative
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* More Projects Strip */}
      <section className="w-full bg-[#F4F8FA] py-16 lg:py-20">
        <div className="max-w-[1160px] mx-auto px-6 sm:px-10">
          <h3 className="font-logo text-2xl font-black text-[#102532] mb-8">
            Explore More Projects
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherProjects.map((item) => (
              <Link
                key={item.slug}
                href={`/projects/${item.slug}`}
                className="bg-white rounded-xl p-4 group transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="aspect-[16/10] rounded-lg overflow-hidden mb-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold uppercase tracking-wider mb-1.5">
                  <span className="text-fuwa-blue">{item.pillar}</span>
                  <span className="text-fuwa-gold-hover">{item.duration}</span>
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

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="min-h-screen w-full overflow-x-clip">
      <Navbar />
      <Suspense fallback={<div className="min-h-screen bg-white pt-32" />}>
        <ProjectContent params={params} />
      </Suspense>
      <PartnersGridSection />
      <ClosingCtaSection
        eyebrow="Co-Create Impact"
        titleStart="Have a Project Idea? Let’s"
        titleHighlight="Build It Together."
        description="Join our network of funders, institutions, and community allies backing women, girls, and children with disabilities across Tanzania."
        primaryCta={{ label: "Partner With Us", href: "/contact#partner" }}
        secondaryCta={{ label: "Support Our Work", href: "/contact#support" }}
      />
      <Footer />
    </div>
  );
}