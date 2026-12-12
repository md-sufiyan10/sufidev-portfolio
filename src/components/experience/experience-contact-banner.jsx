import Link from "next/link";
import Icon from "@/components/common/icon";

export default function ExperienceContactBanner() {
  return (
    <section className="site-container experience-contact-banner" aria-labelledby="experience-contact-heading">
      <div className="experience-contact-icon" aria-hidden="true"><Icon name="monitor" size={42} /><span>&lt;/&gt;</span></div>
      <div className="experience-contact-copy">
        <h2 id="experience-contact-heading">Interested in working together?</h2>
        <p>I&apos;m open to freelance, part-time, and full-time opportunities.</p>
      </div>
      <Link className="button button-primary" href="/#contact"><Icon name="send" size={17} /> Get in Touch</Link>
    </section>
  );
}
