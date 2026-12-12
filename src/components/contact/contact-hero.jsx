import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/common/icon";

export default function ContactHero() {
  return (
    <section className="site-container contact-hero" aria-labelledby="contact-hero-heading">
      <div className="contact-hero-copy">
        <p className="eyebrow"><Icon name="code" size={16} /> Contact Me</p>
        <h1 id="contact-hero-heading">Let&apos;s Build<br />Something <span className="accent-underline">Great</span></h1>
        <p className="contact-hero-description">
          Have a project idea, need a website, or want to discuss an opportunity? I&apos;d love to hear from you. Let&apos;s connect and turn your ideas into a real solution.
        </p>
        <div className="contact-hero-actions">
          <Link className="button button-primary" href="#contact-form"><Icon name="send" size={17} /> Send a Message <Icon name="arrow" size={16} /></Link>
          <button className="button button-outline is-disabled" type="button" disabled title="A scheduling link has not been configured"><Icon name="calendar" size={17} /> Schedule a Call</button>
        </div>
      </div>
      <div className="contact-hero-art">
        <Image src="/images/services/services-hero.png" alt="Laptop displaying an admin dashboard beside a SufiDev mug, plant, and software books" fill priority sizes="(max-width: 760px) 100vw, 55vw" />
      </div>
    </section>
  );
}
