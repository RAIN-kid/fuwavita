import Link from "next/link";
import {
  HeartHandshake,
  MessageSquareHeart,
  Briefcase,
  ShieldCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import PartnersGridSection from "@/components/PartnersGridSection";
import ClosingCtaSection from "@/components/ClosingCtaSection";
import Footer from "@/components/Footer";
import { aboutPageData } from "@/data/fuwavitaData";

export default function AboutPage() {
  const { header, whoWeAre, visionMission, leadershipAndGovernance } =
    aboutPageData;
  const valueIcons = [
    HeartHandshake,
    MessageSquareHeart,
    Briefcase,
    ShieldCheck,
  ];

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

      {/* 2. WHO WE ARE — Clean 2-Photo Layout (1 Medium + 1 Small) & Zero Borders */}
      <section
        id="who-we-are"
        className="scroll-mt-28 w-full bg-white py-20 lg:py-28"
      >
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: 1 Medium Photo + 1 Small Offset Photo */}
            <div className="lg:col-span-6">
              <div className="relative">
                {/* Medium Main Photo */}
                <div className="w-[86%] aspect-[4/3] rounded-xl overflow-hidden bg-[#F4F8FA]">
                  <img
                    src={whoWeAre.collage.topLeft}
                    alt="Women entrepreneurs in production training"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Small Secondary Photo Overlapping Bottom-Right */}
                <div className="w-[48%] aspect-[4/3] rounded-xl overflow-hidden bg-[#F4F8FA] ring-8 ring-white -mt-20 sm:-mt-24 ml-auto relative z-10">
                  <img
                    src={whoWeAre.collage.topRight}
                    alt="Women leadership workshop in Tanzania"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Narrative & Clean Highlights (No Borders) */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-[#102532]/80 mb-3">
                <span className="text-fuwa-blue font-black tracking-tighter">//</span>
                <span>Who We Are</span>
              </div>

              <h2 className="font-logo text-3xl sm:text-4xl lg:text-[42px] font-black text-[#102532] leading-[1.12] mb-6">
                {whoWeAre.titleStart}{" "}
                <span className="text-fuwa-blue">{whoWeAre.titleHighlight}</span>
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-[#102532]/75 leading-relaxed mb-8">
                {whoWeAre.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Clean 3-Column Highlights Without Border Lines */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 bg-[#F4F8FA] rounded-xl p-5">
                {whoWeAre.highlights.map((item) => (
                  <div key={item.label}>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-fuwa-blue block mb-1">
                      {item.label}
                    </span>
                    <p className="font-logo text-sm font-extrabold text-[#102532]">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VISION & MISSION (Alternating Vice-Versa 2-Photo Layouts) + CORE VALUES */}
      <section
        id="vision-mission"
        className="scroll-mt-28 w-full bg-[#F4F8FA] py-20 lg:py-28"
      >
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10">
          {/* Centered Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-20">
            <div className="inline-flex items-center justify-center gap-2 text-sm font-bold text-[#102532]/80 mb-3">
              <span className="text-fuwa-blue font-black tracking-tighter">//</span>
              <span>Purpose & Principles</span>
            </div>

            <h2 className="font-logo text-3xl sm:text-4xl lg:text-[44px] font-black text-[#102532] leading-[1.12]">
              Our Vision, Mission &{" "}
              <span className="text-fuwa-blue">Core Values</span>
            </h2>
          </div>

          {/* ROW 1: OUR VISION — 2 Staggered Photos Left + Text Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24">
            {/* Left: 2 Staggered Photos (Top-Left Medium + Bottom-Right Small) */}
            <div className="lg:col-span-6">
              <div className="relative">
                <div className="w-[82%] aspect-[16/10] rounded-xl overflow-hidden bg-white">
                  <img
                    src={visionMission.visionImage}
                    alt="Inclusive Tanzanian society vision"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-[52%] aspect-[16/10] rounded-xl overflow-hidden bg-white ring-8 ring-[#F4F8FA] -mt-16 sm:-mt-20 ml-auto relative z-10">
                  <img
                    src={whoWeAre.collage.bottomWide}
                    alt="Women and girls leading community change"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right: Vision Narrative */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-[#102532]/80 mb-3">
                <span className="text-fuwa-blue font-black tracking-tighter">//</span>
                <span>Our Vision</span>
              </div>

              <h3 className="font-logo text-3xl sm:text-4xl font-black text-[#102532] leading-[1.15] mb-5">
                A Society Where{" "}
                <span className="text-fuwa-blue">Everyone Belongs & Leads</span>
              </h3>

              <p className="text-base sm:text-lg text-[#102532]/80 leading-relaxed">
                {visionMission.vision}
              </p>
            </div>
          </div>

          {/* ROW 2: OUR MISSION (VICE-VERSA) — Text Left + 2 Staggered Photos Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24">
            {/* Left: Mission Narrative */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-[#102532]/80 mb-3">
                <span className="text-fuwa-blue font-black tracking-tighter">//</span>
                <span>Our Mission</span>
              </div>

              <h3 className="font-logo text-3xl sm:text-4xl font-black text-[#102532] leading-[1.15] mb-5">
                Practical Empowerment &{" "}
                <span className="text-fuwa-blue">Accessible Rights</span>
              </h3>

              <p className="text-base sm:text-lg text-[#102532]/80 leading-relaxed">
                {visionMission.mission}
              </p>
            </div>

            {/* Right: 2 Staggered Photos (Top-Right Medium + Bottom-Left Small — Mirror Style) */}
            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="relative">
                <div className="w-[82%] aspect-[16/10] rounded-xl overflow-hidden bg-white ml-auto">
                  <img
                    src={visionMission.missionImage}
                    alt="Tanzanian Sign Language and accessible training"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-[52%] aspect-[16/10] rounded-xl overflow-hidden bg-white ring-8 ring-[#F4F8FA] -mt-16 sm:-mt-20 mr-auto relative z-10">
                  <img
                    src={header.images.topSide}
                    alt="Women entrepreneurs thriving together"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Core Values — Clean White Container (Zero Border) */}
          <div className="bg-white rounded-xl py-14 px-6 sm:px-10">
            <div className="text-center max-w-xl mx-auto mb-14">
              <span className="text-xs font-extrabold uppercase tracking-widest text-fuwa-blue block mb-2">
                WHAT WE STAND FOR
              </span>
              <h3 className="font-logo text-2xl sm:text-3xl font-black text-[#102532]">
                Our Four Core Values
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-6">
              {visionMission.values.map((val, idx) => {
                const IconComponent = valueIcons[idx % valueIcons.length];
                const isLast = idx === visionMission.values.length - 1;

                return (
                  <div
                    key={val.title}
                    className="relative flex flex-col items-center text-center"
                  >
                    {/* Connector Line on Desktop */}
                    {!isLast && (
                      <div
                        aria-hidden="true"
                        className="hidden lg:block absolute top-10 left-[calc(50%+54px)] right-[calc(-50%+54px)] h-[1.5px] bg-[#102532]/15"
                      />
                    )}

                    {/* Blue Circle with White Icon */}
                    <div className="w-20 h-20 rounded-full bg-fuwa-blue text-white flex items-center justify-center mb-6">
                      <IconComponent className="w-9 h-9 stroke-[1.75]" />
                    </div>

                    <h4 className="font-logo text-xl font-extrabold text-[#102532] mb-2">
                      {val.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#102532]/70 leading-relaxed max-w-[235px]">
                      {val.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. LEADERSHIP, TEAM & GOVERNANCE */}
      <section
        id="governance"
        className="scroll-mt-28 w-full bg-white py-20 lg:py-28"
      >
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
          {/* Centered Header */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center justify-center gap-2 text-sm font-bold text-[#102532]/80 mb-3">
              <span className="text-fuwa-blue font-black tracking-tighter">//</span>
              <span>Leadership & Team</span>
            </div>

            <h2 className="font-logo text-3xl sm:text-4xl lg:text-[44px] font-black text-[#102532] leading-[1.12]">
              The People Behind{" "}
              <span className="text-fuwa-blue">FUWAVITA</span>
            </h2>
          </div>

          {/* Compact Centered Founder Spotlight Card (Zero Empty Space, Zero Border) */}
          <div className="max-w-4xl mx-auto bg-[#F4F8FA] rounded-xl p-6 sm:p-9 mb-20">
            <div className="flex flex-col sm:flex-row items-center gap-7 sm:gap-9">
              <div className="w-48 h-52 sm:w-56 sm:h-60 shrink-0 rounded-xl overflow-hidden bg-white">
                <img
                  src={leadershipAndGovernance.founder.image}
                  alt={leadershipAndGovernance.founder.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="text-center sm:text-left">
                <span className="text-xs font-extrabold uppercase tracking-widest text-fuwa-blue block mb-1.5">
                  {leadershipAndGovernance.founder.role}
                </span>
                <h3 className="font-logo text-2xl sm:text-3xl font-black text-[#102532] mb-3">
                  {leadershipAndGovernance.founder.name}
                </h3>
                <p className="text-sm sm:text-base text-[#102532]/75 leading-relaxed mb-6">
                  {leadershipAndGovernance.founder.bio}
                </p>
                <Link
                  href="/contact#partner"
                  className="inline-block bg-fuwa-blue hover:bg-fuwa-blue-dark text-white font-logo text-xs sm:text-sm font-extrabold uppercase tracking-wider px-7 py-3.5 rounded-lg transition"
                >
                  Partner With Us
                </Link>
              </div>
            </div>
          </div>

          {/* Team Members Grid (4 Clean Cards, Zero Border) */}
          <div className="mb-20">
            <div className="text-center max-w-xl mx-auto mb-12">
              <h3 className="font-logo text-2xl sm:text-3xl font-black text-[#102532]">
                Our Programme & Operations Team
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
              {leadershipAndGovernance.teamMembers.map((member) => (
                <article
                  key={member.name}
                  className="bg-[#F4F8FA] rounded-xl p-4 flex flex-col"
                >
                  <div className="aspect-[4/4.2] rounded-lg overflow-hidden bg-white mb-4">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="px-1 pb-1">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-fuwa-blue block mb-1">
                      {member.role}
                    </span>
                    <h4 className="font-logo text-xl font-extrabold text-[#102532] mb-2">
                      {member.name}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#102532]/70 leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Governance & Accountability Band (Zero Border) */}
          <div className="bg-fuwa-blue-deep text-white rounded-xl p-8 sm:p-12">
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-extrabold uppercase tracking-widest text-fuwa-gold block mb-2">
                GOVERNANCE & SAFEGUARDING
              </span>
              <h3 className="font-logo text-2xl sm:text-3xl font-black text-white">
                Accountability Built Into Every Programme
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {leadershipAndGovernance.governancePillars.map((pillar) => (
                <div key={pillar.title}>
                  <div className="w-10 h-1 bg-fuwa-gold rounded-full mb-4" />
                  <h4 className="font-logo text-lg font-extrabold text-white mb-2">
                    {pillar.title}
                  </h4>
                  <p className="text-sm text-white/80 leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. OUR PARTNERS */}
      <PartnersGridSection />

      {/* 6. CLOSING CTA */}
      <ClosingCtaSection
        eyebrow="Walk With Us"
        titleStart="Ready to Support"
        titleHighlight="Women-Led Inclusion?"
        description="Connect with our team in Dar es Salaam to explore partnerships, mentorship, and community programmes."
      />

      <Footer />
    </div>
  );
}