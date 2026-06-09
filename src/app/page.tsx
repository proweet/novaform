import Hero from "@/components/sections/Hero";
import AboutPreview from "@/components/sections/AboutPreview";
import CapabilitiesGrid from "@/components/sections/CapabilitiesGrid";
import Industries from "@/components/sections/Industries";
import Stats from "@/components/sections/Stats";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <CapabilitiesGrid />
      <Stats />
      <Industries />
      <ContactSection />
    </>
  );
}
