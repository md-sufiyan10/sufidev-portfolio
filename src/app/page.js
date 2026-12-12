import SiteFooter from "@/components/layout/site-footer";
import SiteHeader from "@/components/layout/site-header";
import AboutWork from "@/components/home/about-work";
import ContactBanner from "@/components/home/contact-banner";
import Hero from "@/components/home/hero";
import Process from "@/components/home/process";
import SelectedProjects from "@/components/home/selected-projects";
import Services from "@/components/home/services";
import StatsStrip from "@/components/home/stats-strip";
import TechStack from "@/components/home/tech-stack";

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <StatsStrip />
        <AboutWork />
        <TechStack />
        <SelectedProjects />
        <Services />
        <Process />
        <ContactBanner />
      </main>
      <SiteFooter />
    </>
  );
}
