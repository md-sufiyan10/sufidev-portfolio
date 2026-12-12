import Icon from "@/components/common/icon";

const highlights = [
  { icon: "briefcase", title: "PSPL", caption: "Professional Experience", tone: "orange" },
  { icon: "layers", title: "Career Transition", caption: "Further Learning", tone: "blue" },
  { icon: "code", title: "CODE SQUADZ", caption: "Java Full Stack Training", tone: "orange" },
  { icon: "layers", title: "Chetu Skill Center", caption: "Technical Training", tone: "purple" },
  { icon: "building", title: "Current Role", caption: "Java Backend Developer", tone: "green" },
];

const technologies = ["Java", "Spring Boot", "Hibernate / JPA", "MySQL", "REST APIs", "React", "Next.js", "Tailwind CSS"];

export default function JourneyHighlights() {
  return (
    <section className="site-container journey-highlights" aria-label="Experience summary and technologies">
      <div className="journey-glance">
        <div className="section-title section-title-small"><span className="title-rule" /><h2>Journey at a Glance</h2></div>
        <ul>
          {highlights.map((item) => (
            <li className="journey-highlight-card" key={item.title}>
              <Icon name={item.icon} size={24} className={`tone-${item.tone}`} />
              <strong>{item.title}</strong>
              <span>{item.caption}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="journey-technologies">
        <div className="section-title section-title-small"><span className="title-rule" /><h2>Technologies &amp; Tools</h2></div>
        <ul aria-label="Technologies and tools">
          {technologies.map((technology, index) => (
            <li key={technology}><Icon name={["java", "leaf", "layers", "database", "code", "atom", "code", "git"][index]} size={21} /><span>{technology}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
