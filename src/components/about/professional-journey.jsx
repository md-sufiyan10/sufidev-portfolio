import Icon from "@/components/common/icon";

const projects = [
  { name: "Novel Talent Solutions", type: "Recruitment platform" },
  { name: "CoreTech IT Solutions", type: "IT hardware website" },
  { name: "Online Exam Portal", type: "Examination platform" },
];

export default function ProfessionalJourney() {
  return (
    <section className="site-container about-section journey-section" id="journey" aria-labelledby="journey-heading">
      <div className="section-title section-title-small">
        <span className="title-rule" />
        <div>
          <h2 id="journey-heading">My Professional Journey</h2>
          <p>A timeline of my career so far, with key roles and responsibilities.</p>
        </div>
      </div>
      <div className="about-timeline">
        <span className="timeline-rail" aria-hidden="true" />
        <div className="timeline-icon journey-icon-one" aria-hidden="true"><Icon name="briefcase" size={23} /></div>
        <article className="journey-card project-journey-card">
          <h3>Selected Project Experience</h3>
          <p className="journey-meta">Web development projects</p>
          <p>Previous project experience includes recruitment, IT hardware, and online examination platforms.</p>
          <ul className="journey-projects" aria-label="Previous project experience">
            {projects.map((project) => (
              <li key={project.name}>
                <Icon name="check" size={14} />
                <span><strong>{project.name}</strong><small>{project.type}</small></span>
              </li>
            ))}
          </ul>
        </article>
        <div className="timeline-icon journey-icon-two" aria-hidden="true"><Icon name="code" size={23} /></div>
        <article className="journey-card current-role-card">
          <div className="journey-title-row">
            <div>
              <h3>Java Backend Developer</h3>
              <p className="journey-meta"><strong>Chetu</strong> <span aria-hidden="true">|</span> Current Role</p>
            </div>
            <span className="current-role-badge"><i /> Current Role</span>
          </div>
          <p>
            Working on StigmAttraction, a USA-based dating application, contributing to backend development and maintenance, REST APIs, database integration, subscriptions, referral benefits, and platform enhancements.
          </p>
          <ul className="tag-list journey-tags" aria-label="Current role technologies">
            {["Java", "Spring Boot", "Hibernate / JPA", "MySQL", "REST APIs"].map((skill) => <li className="tag tag-orange" key={skill}>{skill}</li>)}
          </ul>
        </article>
      </div>
    </section>
  );
}
