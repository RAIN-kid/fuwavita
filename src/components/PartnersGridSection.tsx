import { partnerLogos } from "@/data/fuwavitaData";

export default function PartnersGridSection() {
  return (
    <section id="partners" className="w-full bg-white py-20 lg:py-28">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center gap-2 text-sm font-bold text-[#102532]/80 mb-3">
            <span className="text-fuwa-blue font-black tracking-tighter">//</span>
            <span>Our Partners</span>
          </div>

          <h2 className="font-logo text-3xl sm:text-4xl lg:text-[44px] font-black text-[#102532] leading-[1.12]">
            Collaborating for{" "}
            <span className="text-fuwa-blue">Practical Inclusion</span>
          </h2>
        </div>

        {/* 14 Real Partner Logos Grid (Zero Borders, Soft Surface Tint) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4 sm:gap-5">
          {partnerLogos.map((partner) => (
            <div
              key={partner.name}
              title={partner.name}
              className="bg-[#F4F8FA] hover:bg-[#EAF2F6] rounded-xl p-4 h-28 flex items-center justify-center transition-colors"
            >
              <img
                src={partner.src}
                alt={partner.name}
                className="max-h-16 max-w-full w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}