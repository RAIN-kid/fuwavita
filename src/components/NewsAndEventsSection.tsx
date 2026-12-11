import Link from "next/link";
import { newsAndEventsData } from "@/data/fuwavitaData";

export default function NewsAndEventsSection() {
  const [featuredNews, topSideNews, bottomSideNews] = newsAndEventsData;

  return (
    <section id="news-events" className="w-full bg-[#F4F8FA] py-20 lg:py-24">
      {/* Compact Centered Container */}
      <div className="max-w-[1060px] mx-auto px-6 sm:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <div className="inline-flex items-center justify-center gap-2 text-sm font-bold text-[#102532]/80 mb-2.5">
            <span className="text-fuwa-blue font-black tracking-tighter">//</span>
            <span>News & Events</span>
          </div>

          <h2 className="font-logo text-3xl sm:text-4xl font-black text-[#102532] leading-[1.12]">
            Latest <span className="text-fuwa-blue">Updates & Events</span>
          </h2>
        </div>

        {/* Compact Asymmetric Grid: 1 Main Card + 2 Small Stacked Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Main Featured Card (6 Columns) */}
          <Link
            href={`/impact/${featuredNews.slug}`}
            className="lg:col-span-6 bg-white rounded-xl p-3.5 flex flex-col justify-between group transition-transform duration-300 hover:-translate-y-1"
          >
            <div>
              <div className="aspect-[16/9] rounded-lg overflow-hidden bg-fuwa-surface">
                <img
                  src={featuredNews.image}
                  alt={featuredNews.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              <div className="pt-4 pb-1 px-1.5">
                <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold uppercase tracking-wider mb-2">
                  <span className="text-fuwa-blue">{featuredNews.category}</span>
                  <span className="text-fuwa-gold-hover">{featuredNews.date}</span>
                </div>

                <h3 className="font-logo text-xl font-extrabold text-[#102532] group-hover:text-fuwa-blue transition-colors leading-snug mb-2">
                  {featuredNews.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#102532]/70 leading-relaxed line-clamp-2">
                  {featuredNews.summary}
                </p>
              </div>
            </div>
          </Link>

          {/* Right Column: 2 Small Stacked Cards Top & Bottom (6 Columns) */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            {[topSideNews, bottomSideNews].map((item) => (
              <Link
                key={item.slug}
                href={`/impact/${item.slug}`}
                className="flex-1 bg-white rounded-xl p-3.5 flex items-center gap-4 group transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="w-28 h-28 sm:w-32 sm:h-32 shrink-0 rounded-lg overflow-hidden bg-fuwa-surface">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>

                <div className="pr-1">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold uppercase tracking-wider mb-1.5">
                    <span className="text-fuwa-blue">{item.category}</span>
                    <span className="text-fuwa-gold-hover">{item.date}</span>
                  </div>

                  <h3 className="font-logo text-base sm:text-lg font-extrabold text-[#102532] group-hover:text-fuwa-blue transition-colors leading-snug mb-1.5">
                    {item.title}
                  </h3>

                  <p className="text-xs text-[#102532]/70 leading-relaxed line-clamp-2">
                    {item.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Corporate "More News & Events" Button */}
        <div className="mt-14 text-center">
          <Link
            href="/resources#news-events"
            className="inline-block bg-fuwa-blue hover:bg-fuwa-blue-dark text-white font-logo text-sm font-extrabold uppercase tracking-wider px-8 py-3.5 rounded-lg transition"
          >
            More News & Events
          </Link>
        </div>
      </div>
    </section>
  );
}