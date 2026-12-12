import SiteFooter from "@/components/layout/site-footer";
import SiteHeader from "@/components/layout/site-header";
import AboutHero from "@/components/about/about-hero";
import ProfessionalJourney from "@/components/about/professional-journey";
import Education from "@/components/about/education";
import TechnicalSkills from "@/components/about/technical-skills";
import DevelopmentApproach from "@/components/about/development-approach";
import AboutContactBanner from "@/components/about/about-contact-banner";
import AboutScrollReset from "@/components/about/about-scroll-reset";

export const metadata = {
  title: "About Mohd Sufiyan | SufiDev",
  description:
    "Learn about Mohd Sufiyan, Java Backend Developer at Chetu, his experience, education, technical skills, and development approach.",
};

export default function AboutPage() {
  return (
    <>
      <AboutScrollReset />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content" className="about-page">
        <AboutHero />
        <ProfessionalJourney />
        <Education />
        <TechnicalSkills />
        <DevelopmentApproach />
        <AboutContactBanner />
      </main>
      <SiteFooter />
    </>
  );
}
