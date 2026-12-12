import Icon from "@/components/common/icon";

const experiences = [
  {
    title: "Priya Sharma Software Pvt. Ltd. (PSPL)",
    kind: "Professional Experience",
    periodLabel: "Employment Period",
    period: `March 2022 \u2013 September 2024`,
    subtitle: "Java Developer",
    summary: "Java Developer experience at Priya Sharma Software Pvt. Ltd.",
    icon: "building",
    tone: "blue",
  },
  {
    title: "Career Transition",
    kind: "Further Learning",
    periodLabel: "Career Transition",
    period: "After September 2024",
    summary: "A professional transition involving further learning and skill development.",
    icon: "briefcase",
    tone: "orange",
  },
  {
    title: "CODE SQUADZ",
    kind: "Java Full Stack Training",
    periodLabel: "Training Year",
    period: "2025",
    periodNote: "Exact dates not confirmed",
    subtitle: "Java Full Stack Training",
    summary: "Completed Java Full Stack training.",
    icon: "code",
    tone: "purple",
  },
  {
    title: "Chetu Skill Center",
    kind: "Technical Training",
    periodLabel: "Training Period",
    period: `January 2026 \u2013 March 2026`,
    summary: "Completed Java-related technical training at Chetu Skill Center.",
    icon: "layers",
    tone: "blue",
  },
  {
    title: "Chetu",
    kind: "Current Role",
    subtitle: "Java Backend Developer",
    period: "March 2026 – Present",
    summary: "Currently working on StigmAttraction, a USA-based dating application.",
    icon: "building",
    tone: "green",
    current: true,
    detailTitle: "Current Project",
    detail: "StigmAttraction · USA-based dating application",
    technologies: ["Java", "Spring Boot", "Hibernate / JPA", "MySQL", "REST APIs"],
    responsibilities: [
      "Backend development and maintenance",
      "REST APIs and database integration",
      "Subscriptions and referral benefits",
      "Platform enhancements",
    ],
  },
];

function TimelineCard({ experience }) {
  return (
    <li className={`experience-timeline-item${experience.current ? " is-current" : ""}${experience.periodLabel ? " has-period-panel" : ""}`}>
      <span className={`experience-timeline-icon tone-${experience.tone}`} aria-hidden="true"><Icon name={experience.icon} size={23} /></span>
      <article className="experience-card">
        <div className="experience-card-main">
          <div className="experience-card-heading">
            <h3>{experience.title}</h3>
            {experience.current && <span className="experience-current"><i /> Current Role</span>}
          </div>
          <div className="experience-card-meta">
            {experience.subtitle && <strong className="experience-role">{experience.subtitle}</strong>}
            {experience.current && <span className="experience-date">{experience.period}</span>}
          </div>
          <p>{experience.summary}</p>
        </div>
        {experience.periodLabel && (
          <aside className="experience-card-detail experience-card-period">
            <strong>{experience.periodLabel}</strong>
            <p>{experience.period}</p>
            <span className={`experience-kind tone-${experience.tone}`}>{experience.kind}</span>
            {experience.periodNote && <small>{experience.periodNote}</small>}
          </aside>
        )}
        {experience.detail && (
          <aside className="experience-card-detail experience-project-panel">
            <strong>{experience.detailTitle}</strong>
            <p>{experience.detail}</p>
            {experience.responsibilities && <ul className="experience-responsibilities" aria-label="Current project responsibilities">{experience.responsibilities.map((responsibility) => <li key={responsibility}><Icon name="check" size={13} />{responsibility}</li>)}</ul>}
            <strong className="experience-technologies-label">Technologies</strong>
            <ul className="experience-technology-tags" aria-label="Technologies used in current role">
              {experience.technologies.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
          </aside>
        )}
      </article>
    </li>
  );
}

export default function ExperienceTimeline() {
  return (
    <section className="site-container experience-section" id="professional-journey" aria-labelledby="journey-heading">
      <div className="section-title section-title-small">
        <span className="title-rule" />
        <div>
          <h2 id="journey-heading">My Professional Journey</h2>
          <p>A timeline of professional experience, career transition, training, and current role.</p>
        </div>
      </div>
      <ol className="experience-timeline" aria-label="Professional experience timeline">
        {experiences.map((experience) => <TimelineCard key={experience.title} experience={experience} />)}
      </ol>
    </section>
  );
}
