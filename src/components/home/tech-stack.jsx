import Icon from "@/components/common/icon";

const technologies = [
  { name: "Java", icon: "java", tone: "orange" },
  { name: "Spring Boot", icon: "leaf", tone: "green" },
  { name: "Next.js", icon: "code", tone: "navy" },
  { name: "React", icon: "atom", tone: "cyan" },
  { name: "MySQL", icon: "database", tone: "blue" },
  { name: "Hibernate", icon: "layers", tone: "gold" },
  { name: "Docker", icon: "cloud", tone: "blue" },
  { name: "Git", icon: "git", tone: "orange" },
  { name: "More", icon: "dots", tone: "navy" },
];

export default function TechStack() {
  return (
    <section className="site-container content-section tech-section" aria-labelledby="tech-heading">
      <div className="section-title"><span className="title-rule" /><div><h2 id="tech-heading">My Tech Stack</h2><p>Technologies and tools I use to build scalable, secure and modern applications.</p></div></div>
      <ul className="tech-grid">
        {technologies.map((item) => (
          <li className="tech-card" key={item.name}>
            <Icon name={item.icon} size={27} className={`tech-icon tone-${item.tone}`} />
            <span>{item.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
