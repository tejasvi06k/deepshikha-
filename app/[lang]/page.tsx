import About from "@/components/About";
import AdmissionSection from "@/components/AdmissionSection";
import Contact from "@/components/Contact";
import Donate from "@/components/Donate";
import GetHelp from "@/components/GetHelp";
import Hero from "@/components/Hero";
import Spread from "@/components/Spread";
import Support from "@/components/Support";
import VolunteerSection from "@/components/VolunteerSection";
import Work from "@/components/Work";
import InternshipSpotlight from "@/components/spotlight/InternshipSpotlight";
import JourneyPill from "@/components/spotlight/JourneyPill";
import VerificationCard from "@/components/verification/VerificationCard";
import { SHOW_INTERNSHIP_SPOTLIGHT, type Lang } from "@/content/site";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  return (
    <>
      {SHOW_INTERNSHIP_SPOTLIGHT && (
        <>
          <InternshipSpotlight lang={lang} />
          <div className="bg-forest px-5 pb-16 sm:px-8">
            <div className="mx-auto max-w-7xl">
              <VerificationCard lang={lang} />
            </div>
          </div>
          <JourneyPill />
        </>
      )}
      <Hero lang={lang} headingLevel={SHOW_INTERNSHIP_SPOTLIGHT ? 2 : 1} />
      <About lang={lang} />
      <Work lang={lang} />
      <Support lang={lang} />
      <GetHelp lang={lang} />
      <AdmissionSection lang={lang} />
      <Spread lang={lang} />
      <Donate />
      <VolunteerSection lang={lang} />
      <Contact lang={lang} />
    </>
  );
}
