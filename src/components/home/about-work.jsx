import Icon from "@/components/common/icon";

export default function AboutWork() {
  return (
    <section className="site-container about-work-grid" aria-label="About and current work">
      <article className="info-card about-card" id="about">
        <div className="section-title section-title-small"><span className="title-rule" /><h2>About Me</h2></div>
        <p>
          I&apos;m a Java Backend Developer with hands-on experience designing and developing scalable backend systems using Spring Boot, REST APIs, Hibernate and MySQL. I&apos;m currently working at Chetu on a US-based dating app, contributing to backend development, payment integration and platform enhancements.
        </p>
        <a className="text-link" href="#about">More About Me <Icon name="arrow" size={16} /></a>
      </article>
      <article className="info-card current-work-card" id="current-work">
        <span className="status-pill">Current Work</span>
        <div className="work-heading">
          <span className="work-icon"><Icon name="heart" size={27} /></span>
          <div><h2>Dating App – US Project</h2><p className="work-meta">Chetu <span>·</span> Java Backend Developer</p></div>
        </div>
        <p>Working on a US-based dating platform, focusing on backend development, subscription and payment flow, referral benefits, and platform enhancements.</p>
        <ul className="tag-list" aria-label="Technologies and features">
          <li className="tag tag-green">Spring Boot</li><li className="tag tag-blue">REST APIs</li><li className="tag tag-blue">Stripe</li><li className="tag tag-lilac">Referral System</li>
        </ul>
      </article>
    </section>
  );
}
