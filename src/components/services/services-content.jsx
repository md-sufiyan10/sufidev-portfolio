import Link from "next/link";
import Image from "next/image";
import Icon from "@/components/common/icon";
import { processSteps, serviceTechnologies, services, workingReasons } from "@/components/services/service-data";

function ServicesHeroArtwork() {
  return (
    <div className="services-hero-art">
      <Image
        src="/images/services/services-hero.png"
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="(max-width: 760px) 100vw, 52vw"
      />
    </div>
  );
}

export function ServicesHero() {
  return (
    <section className="site-container services-hero" aria-labelledby="services-page-heading">
      <div className="services-hero-copy">
        <p className="eyebrow"><Icon name="code" size={16} /> My Services</p>
        <h1 id="services-page-heading">Services That Bring Your <span>Ideas to Life</span></h1>
        <p className="services-hero-description">End-to-end web development and custom business solutions — from idea and design to development, deployment, and ongoing support.</p>
        <div className="services-hero-actions">
          <Link className="button button-primary" href="#consultation"><Icon name="send" size={16} /> Discuss Your Project <Icon name="arrow" size={16} /></Link>
          <Link className="button button-outline" href="#service-list"><Icon name="layers" size={16} /> Explore Services</Link>
        </div>
      </div>
      <ServicesHeroArtwork />
    </section>
  );
}

export function ServiceList() {
  return (
    <section className="site-container services-offerings" id="service-list" aria-labelledby="services-list-heading">
      <div className="services-centered-heading">
        <span />
        <h2 id="services-list-heading">What I Can Build for You</h2>
        <span />
        <p>Custom, scalable and business-focused web solutions for individuals, startups and companies.</p>
      </div>
      <div className="services-page-grid">
        {services.map((service) => (
          <article className={`services-page-card services-tone-${service.tone}`} key={service.title}>
            {service.popular && <span className="services-popular">Popular</span>}
            <div className="services-card-main">
              <span className="services-card-icon"><Icon name={service.icon} size={24} /></span>
              <div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </div>
            <ul className="services-card-tags" aria-label={`${service.title} technologies`}>
              {service.technologies.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
            <Link className="services-explore-link" href="#consultation">Explore service <Icon name="arrow" size={14} /></Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export function DevelopmentProcess() {
  return (
    <section className="site-container services-process" aria-labelledby="services-process-heading">
      <div className="services-centered-heading">
        <span />
        <h2 id="services-process-heading">From Idea to a Working Product</h2>
        <span />
        <p>A clear, step-by-step process to turn your requirements into a high-quality, production-ready solution.</p>
      </div>
      <ol className="services-process-grid">
        {processSteps.map((step, index) => (
          <li className="services-process-step" key={step.title}>
            <span className="services-process-icon"><Icon name={step.icon} size={23} /></span>
            <span className="services-step-number">{index + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
            {index < processSteps.length - 1 && <Icon className="services-step-arrow" name="arrow" size={17} />}
          </li>
        ))}
      </ol>
    </section>
  );
}

export function ServicesTechnology() {
  return (
    <section className="site-container services-technology" aria-labelledby="services-tech-heading">
      <div className="services-centered-heading">
        <span />
        <h2 id="services-tech-heading">Technology Stack</h2>
        <span />
        <p>Technologies and tools I use to build modern, secure and scalable applications.</p>
      </div>
      <ul className="services-tech-list">
        {serviceTechnologies.map((technology) => <li key={technology.name}><Icon className={`services-tech-icon tone-${technology.tone}`} name={technology.icon} size={18} /><span>{technology.name}</span></li>)}
      </ul>
    </section>
  );
}

export function WhyWorkWithMe() {
  return (
    <section className="site-container services-why" aria-labelledby="services-why-heading">
      <div className="services-centered-heading">
        <span />
        <h2 id="services-why-heading">Why Work With Me?</h2>
        <span />
      </div>
      <div className="services-why-grid">
        {workingReasons.map((reason) => <article className="services-why-card" key={reason.title}><span><Icon name={reason.icon} size={25} /></span><div><h3>{reason.title}</h3><p>{reason.description}</p></div></article>)}
      </div>
    </section>
  );
}

export function ServicesContactBanner() {
  return (
    <section className="site-container services-contact-banner" id="consultation" aria-labelledby="services-contact-heading">
      <div className="services-contact-icon"><Icon name="monitor" size={41} /><b>&lt;/&gt;</b></div>
      <div className="services-contact-copy"><h2 id="services-contact-heading">Have a project in mind?</h2><p>Let&apos;s discuss your requirements and build a solution together.</p></div>
      <Link className="button button-primary" href="/#contact"><Icon name="send" size={16} /> Get a Free Consultation <Icon name="arrow" size={15} /></Link>
    </section>
  );
}
