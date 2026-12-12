import Icon from "@/components/common/icon";
import ProjectPreview from "@/components/home/project-preview";
import { projects as projectData } from "@/components/projects/project-data";

const xevoProject = projectData.find((project) => project.id === "xevo-tools");

const projects = [
  {
    type: "talent",
    title: "Novel Talent Solutions",
    subtitle: "Recruitment · Careers · Talent",
    description: "Online recruitment website for IT and non-IT hiring.",
    tags: ["Next.js", "React", "Tailwind CSS"],
    status: "Live",
  },
  {
    type: "coretech",
    title: "CoreTech IT Solutions",
    subtitle: "Laptop · Desktop · Repair",
    description: "Laptop and hardware business website.",
    tags: ["React", "Spring Boot", "MySQL"],
    status: "Live",
  },
  {
    type: "exam",
    title: "Online Exam Portal",
    subtitle: "Exams · Results · Learning",
    description: "Online test, results, and performance tracking.",
    tags: ["Spring Boot", "Thymeleaf", "MySQL"],
    status: "In Development",
  },
  {
    type: "xevo",
    title: xevoProject.name,
    subtitle: xevoProject.homeSubtitle,
    description: xevoProject.description,
    tags: xevoProject.technologies,
    status: xevoProject.status,
    image: xevoProject.image,
  },
];

export default function SelectedProjects() {
  return (
    <section className="site-container content-section projects-section" id="projects" aria-labelledby="projects-heading">
      <div className="section-heading-row">
        <div className="section-title"><span className="title-rule" /><div><h2 id="projects-heading">Selected Projects</h2><p>A few real-world projects I&apos;ve built and worked on.</p></div></div>
        <span className="text-link muted-link" aria-disabled="true" title="Projects page is not part of this release">View All Projects <Icon name="arrow" size={16} /></span>
      </div>
      <div className="projects-grid">
        {projects.map((project) => (
          <article className={`project-card${project.type === "xevo" ? " project-card-xevo" : ""}`} key={project.title}>
            <ProjectPreview type={project.type} title={project.title} subtitle={project.subtitle} image={project.image} />
            <div className="project-info">
              <div className="project-title-row"><h3>{project.title}</h3><span className={`project-status ${project.status === "Live" ? "status-live" : "status-progress"}`}>{project.status}</span></div>
              <p>{project.description}</p>
              <ul className="tag-list" aria-label={`${project.title} technologies`}>
                {project.tags.map((tag, index) => <li className={`tag ${index === 0 ? "tag-blue" : index === 1 ? "tag-green" : "tag-lilac"}`} key={tag}>{tag}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
