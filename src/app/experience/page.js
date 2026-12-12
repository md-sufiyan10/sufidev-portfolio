import SiteFooter from "@/components/layout/site-footer";
import SiteHeader from "@/components/layout/site-header";
import ExperienceHero from "@/components/experience/experience-hero";
import ExperienceTimeline from "@/components/experience/experience-timeline";
import JourneyHighlights from "@/components/experience/journey-highlights";
import ExperienceContactBanner from "@/components/experience/experience-contact-banner";
import ExperienceScrollReset from "@/components/experience/experience-scroll-reset";

export const metadata = {
  title: "Professional Experience | Mohd Sufiyan | SufiDev",
  description:
    "Explore Mohd Sufiyan's professional journey, Java Full Stack training, current Java Backend Developer role at Chetu, and technical experience.",
};

export default function ExperiencePage() {
  return (
    <>
      <ExperienceScrollReset />
      <a className="skip-link" href="#experience-main">Skip to content</a>
      <SiteHeader />
      <main id="experience-main" className="experience-page">
        <ExperienceHero />
        <ExperienceTimeline />
        <JourneyHighlights />
        <ExperienceContactBanner />
      </main>
      <SiteFooter />
    </>
  );
}
