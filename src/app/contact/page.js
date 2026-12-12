import SiteFooter from "@/components/layout/site-footer";
import SiteHeader from "@/components/layout/site-header";
import ContactScrollReset from "@/components/contact/contact-scroll-reset";
import ContactHero from "@/components/contact/contact-hero";
import { ContactFinalBanner, ContactFormSection, DiscussionTopics } from "@/components/contact/contact-content";

export const metadata = {
  title: "Contact | SufiDev",
  description: "Contact Mohd Sufiyan to discuss a website, backend, dashboard, support, or collaboration project.",
};

export default function ContactPage() {
  return (
    <>
      <ContactScrollReset />
      <a className="skip-link" href="#contact-main">Skip to content</a>
      <SiteHeader />
      <main id="contact-main" className="contact-page">
        <ContactHero />
        <ContactFormSection />
        <DiscussionTopics />
        <ContactFinalBanner />
      </main>
      <SiteFooter />
    </>
  );
}
