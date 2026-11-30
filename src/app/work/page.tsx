import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WorkGallery } from "@/components/work/WorkGallery";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected WideAngle work across media, technology, innovation and community.",
};

export default function WorkPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="flex-1 bg-wa-black pb-32 pt-24 md:pt-28">
        {/* Image-first archive: no visible page heading by design; the heading exists for assistive tech */}
        <h1 className="sr-only">Work</h1>
        <div className="frame">
          <WorkGallery />
        </div>
      </main>
      {/* Bottom padding over the cube field so the copyright row clears the fixed domain bar */}
      <Footer className="pb-16" />
    </>
  );
}
