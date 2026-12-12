import SiteFooter from "@/components/layout/site-footer";
import SiteHeader from "@/components/layout/site-header";
import ServicesScrollReset from "@/components/services/services-scroll-reset";
import { DevelopmentProcess, ServiceList, ServicesContactBanner, ServicesHero, ServicesTechnology, WhyWorkWithMe } from "@/components/services/services-content";

export const metadata = {
  title: "Services | SufiDev",
  description: "Explore Java backend, full-stack web development, frontend, admin dashboard, database integration and deployment services by Mohd Sufiyan.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesScrollReset />
      <a className="skip-link" href="#services-main">Skip to content</a>
      <SiteHeader />
      <main className="services-page" id="services-main">
        <ServicesHero />
        <ServiceList />
        <DevelopmentProcess />
        <ServicesTechnology />
        <WhyWorkWithMe />
        <ServicesContactBanner />
      </main>
      <SiteFooter />
    </>
  );
}
