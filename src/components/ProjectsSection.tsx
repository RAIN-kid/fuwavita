import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects2026, timelineMilestones } from "@/data/fuwavitaData";

export default function ProjectsSection() {
  const featuredProjects = projects2026.slice(0, 3);

  return (
    <section id="projects-2026" className="w-full">
      {/* 1. FEATURED PROJECTS (Full-Width FUWAVITA Blue #2B8EAD, Zero Shadow) */}
      <div className="w-full bg-fuwa-blue py-20 lg:py-28">
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
          {/* Centered Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center justify-center gap-2 text-sm font-bold text-white/90 mb-3">
              <span className="text-fuwa-gold font-black tracking-tighter">//</span>
              <span>Featured Projects</span>
            </div>

            <h2 className="font-logo text-3xl sm:text-4xl lg:text-[44px] font-black text-white leading-[1.12]">
              Active Initiatives{" "}
              <span className="text-fuwa-gold">Driving Change</span>
            </h2>
          </div>

          {/* 3 Compact Clickable Project Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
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

          {/* Corporate "More Projects" CTA Button */}
          <div className="mt-16 pt-4 text-center">
            <Link
              href="/projects"
              className="inline-block bg-fuwa-gold hover:bg-fuwa-gold-hover text-[#102532] font-logo text-sm font-extrabold uppercase tracking-wider px-9 py-4 rounded-lg transition"
            >
              View All Projects
            </Link>
          </div>
        </div>
      </div>

      {/* 2. DOCUMENTED JOURNEY MILESTONES (Full-Width Clean White #FFFFFF) */}
      <div className="w-full bg-white py-20 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center justify-center gap-2 text-sm font-bold text-[#102532]/80 mb-3">
              <span className="text-fuwa-blue font-black tracking-tighter">//</span>
              <span>Our Journey</span>
            </div>

            <h2 className="font-logo text-3xl sm:text-4xl font-black text-[#102532] leading-[1.12]">
              Documented Programme{" "}
              <span className="text-fuwa-blue">Milestones</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {timelineMilestones.map((item, idx) => (
              <div key={idx} className="border-t-2 border-fuwa-blue pt-5">
                <span className="font-logo text-lg font-black text-fuwa-blue block mb-1.5">
                  {item.period}
                </span>
                <h3 className="font-logo text-xl font-extrabold text-[#102532] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#102532]/75 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}