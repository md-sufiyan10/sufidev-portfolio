import Link from "next/link";
import Icon from "@/components/common/icon";

export default function ProjectsContactBanner() {
  return (
    <section className="site-container projects-contact-banner" aria-labelledby="projects-contact-heading">
      <div className="projects-contact-icon"><Icon name="monitor" size={43} /><span>&lt;/&gt;</span></div>
      <div className="projects-contact-copy">
        <h2 id="projects-contact-heading">Need a similar project or admin dashboard?</h2>
        <p>Let&apos;s discuss your requirements and build a solution tailored for your business.</p>
      </div>
      <Link className="button button-primary" href="/#contact"><Icon name="send" size={17} /> Get a Free Consultation <Icon name="arrow" size={16} /></Link>
    </section>
  );
}
