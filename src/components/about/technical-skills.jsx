import Icon from "@/components/common/icon";

const skillGroups = [
  { title: "Backend", icon: "layers", items: ["Java", "Spring Boot", "REST APIs", "Servlets", "JSP"] },
  { title: "Database & ORM", icon: "database", items: ["MySQL", "Oracle SQL (Basics)", "Hibernate / JPA", "JDBC"] },
  { title: "Frontend", icon: "code", items: ["JavaScript", "HTML5", "CSS3", "React", "Next.js", "Tailwind CSS"] },
  { title: "Tools & Testing", icon: "tools", items: ["Git", "IntelliJ IDEA", "Eclipse", "Postman", "JUnit (Basics)"] },
  { title: "Additional Exposure", icon: "layers", items: ["Salesforce fundamentals", "Objects, workflows & automation (training exposure)"] },
];

export default function TechnicalSkills() {
  return (
    <section className="site-container about-section skills-section" aria-labelledby="skills-heading">
      <div className="section-title section-title-small">
        <span className="title-rule" />
        <div>
          <h2 id="skills-heading">Technical Skills</h2>
          <p>Technologies and tools I work with to build scalable, secure and modern applications.</p>
        </div>
      </div>
      <div className="about-skills-grid">
        {skillGroups.map((group) => (
          <article className="about-skill-card" key={group.title}>
            <h3><Icon name={group.icon} size={20} />{group.title}</h3>
            <ul aria-label={`${group.title} skills`}>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}
