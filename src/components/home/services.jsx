import Icon from "@/components/common/icon";

const services = [
  { icon: "code", title: "Custom Web Development", description: "Business websites, portfolios, and company web apps using Next.js / React." },
  { icon: "layers", title: "Backend Development", description: "Scalable and secure backend systems using Java, Spring Boot and REST APIs." },
  { icon: "rocket", title: "Freelance Website Solutions", description: "End-to-end website development, deployment and maintenance." },
];

export default function Services() {
  return (
    <section className="site-container content-section services-section" id="services" aria-labelledby="services-heading">
      <div className="section-title"><span className="title-rule" /><div><h2 id="services-heading">Services I Offer</h2><p>Web development services for businesses, startups and individuals.</p></div></div>
      <div className="services-grid">
        {services.map((service) => (
          <article className="service-card" key={service.title}>
            <span className="service-icon"><Icon name={service.icon} size={26} /></span>
            <div><h3>{service.title}</h3><p>{service.description}</p></div>
          </article>
        ))}
      </div>
    </section>
  );
}
