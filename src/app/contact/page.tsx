import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import GetInvolvedInteractive from "@/components/GetInvolvedInteractive";
import Footer from "@/components/Footer";
import { getInvolvedPageData } from "@/data/fuwavitaData";

export default function ContactPage() {
  const { header } = getInvolvedPageData;

  return (
    <div className="min-h-screen w-full overflow-x-clip">
      <Navbar />

      <PageHeader
        eyebrow={header.eyebrow}
        titleStart={header.titleStart}
        titleHighlight={header.titleHighlight}
        description={header.description}
        images={header.images}
      />

      <GetInvolvedInteractive />

      <Footer />
    </div>
  );
}