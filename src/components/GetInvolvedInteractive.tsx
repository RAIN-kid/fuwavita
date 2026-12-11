"use client";

import { useState } from "react";
import {
  Handshake,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Wrench,
  BookOpen,
  ShieldCheck,
} from "lucide-react";
import { getInvolvedPageData, siteConfig } from "@/data/fuwavitaData";

export default function GetInvolvedInteractive() {
  const { partnerTracks, volunteerRoles, supportAreas } = getInvolvedPageData;

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const jumpToContactWithSubject = (prefilledSubject: string) => {
    setSubject(prefilledSubject);
    setSubmitted(false);
    const contactEl = document.getElementById("contact-us");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const supportIcons = [Wrench, BookOpen, ShieldCheck];

  return (
    <>
      {/* 1. BECOME A PARTNER — Staggered Joyful Photos Left + Open Tracks Right (Anchor: /contact#partner) */}
      <section
        id="partner"
        className="scroll-mt-28 w-full bg-white py-20 lg:py-28"
      >
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: 2 Staggered Joyful Photos */}
            <div className="lg:col-span-6">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="w-36 h-36 rounded-2xl bg-fuwa-gold absolute -top-3 -left-3 z-0"
                />
                <div className="relative z-10 w-[85%] aspect-[4/3] rounded-xl overflow-hidden bg-[#F4F8FA]">
                  <img
                    src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=85&w=900"
                    alt="FUWAVITA institutional collaboration"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="relative z-20 w-[48%] aspect-[4/3] rounded-xl overflow-hidden bg-[#F4F8FA] ring-8 ring-white -mt-20 ml-auto">
                  <img
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=85&w=700"
                    alt="Sign language and community dialogue"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right: Partnership Tracks */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-[#102532]/80 mb-3">
                <span className="text-fuwa-blue font-black tracking-tighter">//</span>
                <span>Become a Partner</span>
              </div>

              <h2 className="font-logo text-3xl sm:text-4xl lg:text-[42px] font-black text-[#102532] leading-[1.12] mb-4">
                Co-Create Lasting{" "}
                <span className="text-fuwa-blue">Inclusion & Growth</span>
              </h2>

              <p className="text-sm sm:text-base text-[#102532]/75 leading-relaxed mb-7">
                We collaborate with international foundations, government agencies, civil society networks, and private-sector allies to scale women-led disability programmes across Tanzania.
              </p>

              <div className="space-y-4 mb-8">
                {partnerTracks.map((track) => (
                  <div
                    key={track.title}
                    className="bg-[#F4F8FA] rounded-xl p-5 flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-lg bg-fuwa-blue text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Handshake className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-logo text-lg font-extrabold text-[#102532] mb-1">
                        {track.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#102532]/70 leading-relaxed">
                        {track.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  jumpToContactWithSubject("Partnership Inquiry with FUWAVITA")
                }
                className="inline-flex items-center gap-2 bg-fuwa-blue hover:bg-fuwa-blue-dark text-white font-logo text-sm font-extrabold px-8 py-4 rounded-lg transition cursor-pointer"
              >
                <span>Start a Partnership</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VOLUNTEER WITH US — Standalone Editorial Split Layout (Anchor: /contact#volunteer) */}
      <section
        id="volunteer"
        className="scroll-mt-28 w-full bg-[#F4F8FA] py-20 lg:py-28"
      >
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: Narrative & CTA */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-[#102532]/80 mb-3">
                <span className="text-fuwa-blue font-black tracking-tighter">//</span>
                <span>Volunteer With Us</span>
              </div>

              <h2 className="font-logo text-3xl sm:text-4xl lg:text-[42px] font-black text-[#102532] leading-[1.12] mb-4">
                Share Your Skills &{" "}
                <span className="text-fuwa-blue">Time With Purpose</span>
              </h2>

              <p className="text-sm sm:text-base text-[#102532]/75 leading-relaxed mb-7">
                Join Deaf and hearing allies contributing practical expertise at our Kinondoni learning centre and across community workshops in Tanzania.
              </p>

              <div className="aspect-[16/10] rounded-xl overflow-hidden bg-white mb-7">
                <img
                  src="/hero-fuwavita.webp"
                  alt="Volunteers and members at FUWAVITA"
                  className="w-full h-full object-cover"
                />
              </div>

              <button
                type="button"
                onClick={() =>
                  jumpToContactWithSubject("Volunteer Application — FUWAVITA")
                }
                className="inline-flex items-center gap-2 bg-fuwa-gold hover:bg-fuwa-gold-hover text-[#102532] font-logo text-sm font-extrabold px-8 py-4 rounded-lg transition cursor-pointer"
              >
                <span>Apply to Volunteer</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Right: Open Numbered Roles (No Boxy Card Grid) */}
            <div className="lg:col-span-7 space-y-8">
              {volunteerRoles.map((item, idx) => (
                <div
                  key={item.role}
                  className="flex items-start gap-5 bg-white rounded-xl p-6 sm:p-7"
                >
                  <span className="w-12 h-12 rounded-full bg-fuwa-blue text-white font-logo text-base font-black flex items-center justify-center shrink-0">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-logo text-xl font-extrabold text-[#102532] mb-2">
                      {item.role}
                    </h3>
                    <p className="text-sm text-[#102532]/75 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. SUPPORT OUR WORK — Standalone Full-Width Vibrant Blue Band (Anchor: /contact#support) */}
      <section
        id="support"
        className="scroll-mt-28 w-full bg-fuwa-blue text-white py-20 lg:py-28 relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="w-80 h-80 rounded-full bg-fuwa-gold/15 -top-24 -right-24 absolute pointer-events-none"
        />

        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-white/90 mb-3">
                <span className="text-fuwa-gold font-black tracking-tighter">//</span>
                <span>Support Our Work</span>
              </div>

              <h2 className="font-logo text-3xl sm:text-4xl lg:text-[44px] font-black text-white leading-[1.12]">
                Equip Women Entrepreneurs &{" "}
                <span className="text-fuwa-gold">Accessible Classrooms</span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() =>
                jumpToContactWithSubject("Supporting Tools & Training — FUWAVITA")
              }
              className="self-start lg:self-auto bg-fuwa-gold hover:bg-fuwa-gold-hover text-[#102532] font-logo text-sm font-extrabold px-8 py-4 rounded-lg transition cursor-pointer shrink-0"
            >
              Sponsor Tools or Training
            </button>
          </div>

          {/* 3 Open Columns (Zero Boxes, Clean Gold Accent Bars) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {supportAreas.map((sup, idx) => {
              const IconComponent = supportIcons[idx % supportIcons.length];
              return (
                <div key={sup.item}>
                  <div className="w-12 h-12 rounded-xl bg-fuwa-gold text-[#102532] flex items-center justify-center mb-5">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="font-logo text-xl sm:text-2xl font-extrabold text-white mb-2.5">
                    {sup.item}
                  </h3>
                  <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                    {sup.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CONTACT US SECTION — Matching Your Reference Screenshot Layout (Anchor: /contact#contact-us) */}
      <section
        id="contact-us"
        className="scroll-mt-28 w-full bg-white py-20 lg:py-28"
      >
        <div className="max-w-[1240px] mx-auto px-6 sm:px-10">
          {/* Top Row: Left Heading + Top-Right Circular Emblem (Matches Screenshot) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 text-sm font-bold text-[#102532]/75 mb-2.5">
                <span className="w-5 h-0.5 bg-fuwa-blue inline-block" />
                <span>Contact Us</span>
              </div>

              <h2 className="font-logo text-3xl sm:text-4xl lg:text-[44px] font-black text-[#102532] leading-[1.12]">
                Join Us in Creating{" "}
                <span className="text-fuwa-blue">Something Great</span>
              </h2>
            </div>

            {/* Decorative Circular Brand Badge on Top-Right */}
            <div className="hidden sm:flex items-center shrink-0">
              <div className="relative w-24 h-24 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-fuwa-gold absolute left-0" />
                <div className="w-20 h-20 rounded-full bg-[#102532] text-white relative z-10 ml-5 flex items-center justify-center">
                  <div className="w-9 h-9 rounded-full bg-fuwa-gold text-[#102532] flex items-center justify-center">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Grid: Left Form (7 Cols) + Right Brand Info Card (5 Cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Form */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="bg-[#F4F8FA] rounded-2xl p-8 sm:p-10 text-center h-full flex flex-col items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-fuwa-blue text-white flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-logo text-2xl font-black text-[#102532] mb-2">
                    Asante, {firstName || "Friend"}!
                  </h3>
                  <p className="text-sm text-[#102532]/75 max-w-md mb-6 leading-relaxed">
                    Your message regarding{" "}
                    <strong>{subject || "FUWAVITA"}</strong> is ready. Click below to send it directly to{" "}
                    <span className="font-bold text-fuwa-blue">{siteConfig.email}</span>.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <a
                      href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                        subject || "Inquiry from FUWAVITA Website"
                      )}&body=${encodeURIComponent(
                        `Name: ${firstName} ${lastName}\nEmail: ${email}\nPhone: ${phone}\n\n${message}`
                      )}`}
                      className="bg-fuwa-blue hover:bg-fuwa-blue-dark text-white font-logo text-xs font-extrabold px-6 py-3.5 rounded-full transition"
                    >
                      Open in Email App
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="bg-white text-[#102532] font-logo text-xs font-extrabold px-6 py-3.5 rounded-full transition cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="First Name *"
                      className="w-full bg-[#F4F8FA] rounded-xl px-5 py-4 text-sm text-[#102532] placeholder:text-[#102532]/50 focus:outline-none focus:ring-2 focus:ring-fuwa-blue"
                    />
                    <input
                      type="text"
                      required
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Last Name *"
                      className="w-full bg-[#F4F8FA] rounded-xl px-5 py-4 text-sm text-[#102532] placeholder:text-[#102532]/50 focus:outline-none focus:ring-2 focus:ring-fuwa-blue"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email *"
                      className="w-full bg-[#F4F8FA] rounded-xl px-5 py-4 text-sm text-[#102532] placeholder:text-[#102532]/50 focus:outline-none focus:ring-2 focus:ring-fuwa-blue"
                    />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone Number *"
                      className="w-full bg-[#F4F8FA] rounded-xl px-5 py-4 text-sm text-[#102532] placeholder:text-[#102532]/50 focus:outline-none focus:ring-2 focus:ring-fuwa-blue"
                    />
                  </div>

                  <input
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Subject *"
                    className="w-full bg-[#F4F8FA] rounded-xl px-5 py-4 text-sm text-[#102532] placeholder:text-[#102532]/50 focus:outline-none focus:ring-2 focus:ring-fuwa-blue"
                  />

                  <textarea
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Message *"
                    className="w-full bg-[#F4F8FA] rounded-xl px-5 py-4 text-sm text-[#102532] placeholder:text-[#102532]/50 focus:outline-none focus:ring-2 focus:ring-fuwa-blue"
                  />

                  <div className="pt-2 flex items-center gap-2.5">
                    <button
                      type="submit"
                      className="bg-fuwa-blue hover:bg-fuwa-blue-dark text-white font-logo text-sm font-extrabold px-8 py-3.5 rounded-full transition cursor-pointer"
                    >
                      Send Message
                    </button>
                    <button
                      type="submit"
                      aria-label="Submit form"
                      className="w-11 h-11 rounded-full bg-[#102532] hover:bg-fuwa-gold text-white hover:text-[#102532] flex items-center justify-center transition cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Right Card: Address, Contact, Open Time & Real Social Media Icons */}
            <div className="lg:col-span-5 bg-fuwa-blue text-white rounded-2xl p-8 sm:p-9 flex flex-col justify-between space-y-6">
              <div>
                <h3 className="font-logo text-lg font-extrabold text-fuwa-gold mb-1.5">
                  Address
                </h3>
                <p className="text-sm text-white/90 leading-relaxed">
                  {siteConfig.office}
                  <br />
                  {siteConfig.postal}
                </p>
              </div>

              <div>
                <h3 className="font-logo text-lg font-extrabold text-fuwa-gold mb-1.5">
                  Contact
                </h3>
                <p className="text-sm text-white/90 leading-relaxed">
                  Email : {siteConfig.email}
                  <br />
                  Registration : NGO Reg. No. 17120
                </p>
              </div>

              <div>
                <h3 className="font-logo text-lg font-extrabold text-fuwa-gold mb-1.5">
                  Open Time
                </h3>
                <p className="text-sm text-white/90 leading-relaxed">
                  Monday - Friday : 08:30 - 17:00
                  <br />
                  Saturday : By Appointment
                </p>
              </div>

              <div>
                <h3 className="font-logo text-lg font-extrabold text-fuwa-gold mb-3">
                  Stay Connected
                </h3>
                <div className="flex items-center gap-3">
                  {/* Facebook */}
                  <a
                    href="https://www.facebook.com/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="w-10 h-10 rounded-full bg-[#102532] hover:bg-fuwa-gold text-white hover:text-[#102532] flex items-center justify-center transition"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V21h3.4z" />
                    </svg>
                  </a>

                  {/* X / Twitter */}
                  <a
                    href="https://x.com/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="X Twitter"
                    className="w-10 h-10 rounded-full bg-[#102532] hover:bg-fuwa-gold text-white hover:text-[#102532] flex items-center justify-center transition"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>

                  {/* Instagram */}
                  <a
                    href={siteConfig.instagram}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="w-10 h-10 rounded-full bg-[#102532] hover:bg-fuwa-gold text-white hover:text-[#102532] flex items-center justify-center transition"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1.1.4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.4-2.2.4-1.3.1-1.6.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1.1-.4-2.2-.1-1.3-.1-1.6-.1-4.9s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1.1-.4 2.2-.4 1.3-.1 1.6-.1 4.9-.1M12 0C8.7 0 8.3 0 7.1.1 5.8.1 4.9.3 4.1.6c-.8.3-1.5.7-2.2 1.4C1.2 2.7.8 3.4.5 4.2c-.3.8-.5 1.7-.5 3C0 8.4 0 8.8 0 12s0 3.6.1 4.9c.1 1.3.3 2.2.6 3 .3.8.7 1.5 1.4 2.2.7.7 1.4 1.1 2.2 1.4.8.3 1.7.5 3 .6 1.3.1 1.7.1 4.9.1s3.6 0 4.9-.1c1.3-.1 2.2-.3 3-.6.8-.3 1.5-.7 2.2-1.4.7-.7 1.1-1.4 1.4-2.2.3-.8.5-1.7.6-3 .1-1.3.1-1.7.1-4.9s0-3.6-.1-4.9c-.1-1.3-.3-2.2-.6-3-.3-.8-.7-1.5-1.4-2.2-.7-.7-1.4-1.1-2.2-1.4-.8-.3-1.7-.5-3-.6C15.6 0 15.2 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8z" />
                    </svg>
                  </a>

                  {/* YouTube */}
                  <a
                    href="https://www.youtube.com/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="YouTube"
                    className="w-10 h-10 rounded-full bg-[#102532] hover:bg-fuwa-gold text-white hover:text-[#102532] flex items-center justify-center transition"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                    </svg>
                  </a>

                  {/* LinkedIn */}
                  <a
                    href="https://www.linkedin.com/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="w-10 h-10 rounded-full bg-[#102532] hover:bg-fuwa-gold text-white hover:text-[#102532] flex items-center justify-center transition"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.2 8.2h4.6V23H.2V8.2zm7.6 0h4.4v2h.1c.6-1.2 2.1-2.4 4.3-2.4 4.6 0 5.4 3 5.4 6.9V23h-4.6v-7.3c0-1.7 0-4-2.4-4s-2.8 1.9-2.8 3.9V23H7.8V8.2z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FULL-WIDTH GOOGLE MAP AT THE VERY BOTTOM */}
      <section aria-label="FUWAVITA Location Map" className="w-full bg-[#F4F8FA]">
        <div className="w-full h-[360px] sm:h-[420px]">
          <iframe
            title="FUWAVITA Office — Mwananyamala, Kinondoni, Dar es Salaam"
            src="https://www.google.com/maps?q=Mwananyamala,+Kinondoni,+Dar+es+Salaam,+Tanzania&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}