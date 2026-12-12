import Icon from "@/components/common/icon";
import Link from "next/link";

export default function AboutContactBanner() {
  return (
    <section className="site-container about-contact-banner" aria-labelledby="about-contact-heading">
      <div className="about-contact-icon" aria-hidden="true"><Icon name="monitor" size={43} /><span>&lt;/&gt;</span></div>
      <div className="about-contact-copy">
        <h2 id="about-contact-heading">Have a project idea?</h2>
        <p>Let&apos;s discuss your requirements and build it together.</p>
      </div>
      <Link className="button button-primary" href="/#contact"><Icon name="send" size={17} /> Get in Touch</Link>
    </section>
  );
}
