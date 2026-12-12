import SiteFooter from "@/components/layout/site-footer";
import SiteHeader from "@/components/layout/site-header";
import ProjectsHero from "@/components/projects/projects-hero";
import ProjectGallery from "@/components/projects/project-gallery";
import AdminDashboards from "@/components/projects/admin-dashboards";
import ProjectsContactBanner from "@/components/projects/projects-contact-banner";
import ProjectsScrollReset from "@/components/projects/projects-scroll-reset";

export const metadata = {
  title: "Projects | SufiDev",
  description:
    "Explore Mohd Sufiyan's web applications, recruitment and IT service websites, an examination portal, and project-specific admin dashboard designs.",
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectsScrollReset />
      <a className="skip-link" href="#projects-main">Skip to content</a>
      <SiteHeader />
      <main id="projects-main" className="projects-page">
        <ProjectsHero />
        <ProjectGallery />
        <AdminDashboards />
        <ProjectsContactBanner />
      </main>
      <SiteFooter />
    </>
  );
}
