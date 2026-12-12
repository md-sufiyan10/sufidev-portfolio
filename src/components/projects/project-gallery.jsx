"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Icon from "@/components/common/icon";
import { projectFilters, projects } from "@/components/projects/project-data";

const standardProjects = projects.filter((project) => project.id !== "xevo-tools");

function ProjectCard({ project }) {
  return (
    <article className={`projects-page-card brand-${project.brand}`}>
      <div className="projects-page-card-main">
        <div className="projects-page-preview">
          <Image src={project.image} alt={project.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 38vw" />
        </div>
        <div className="projects-page-card-copy">
          <div className="projects-page-card-title">
            <h3>{project.name}</h3>
          </div>
          <p>{project.description}</p>
          <span className={`project-status project-status-${project.statusTone}`}>
            {project.statusTone === "live" && <i aria-hidden="true" />}
            {project.status}
          </span>
        </div>
      </div>
      <ul className="projects-page-tags" aria-label={`${project.name} technologies`}>
        {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
      </ul>
    </article>
  );
}

function XevoShowcase({ project }) {
  return (
    <article className="projects-page-card xevo-showcase brand-xevo" id="xevo-tools">
      <div className="xevo-showcase-image">
        <Image src={project.image} alt={project.alt} fill sizes="(max-width: 900px) calc(100vw - 40px), 44vw" />
      </div>
      <div className="xevo-showcase-copy">
        <div className="projects-page-card-title"><h3>{project.name}</h3></div>
        <p>{project.description}</p>
        <ul className="xevo-tool-list" aria-label={`${project.name} included tools`}>
          {project.tools.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
        <span className={`project-status project-status-${project.statusTone}`}>{project.status}</span>
        <ul className="projects-page-tags" aria-label={`${project.name} technologies`}>
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      </div>
    </article>
  );
}

export default function ProjectGallery() {
  const [activeFilter, setActiveFilter] = useState("all");
  const xevoProject = projects.find((project) => project.id === "xevo-tools");
  const visibleProjects = useMemo(
    () => activeFilter === "all" ? standardProjects : standardProjects.filter((project) => project.filters.includes(activeFilter)),
    [activeFilter],
  );
  const showXevo = activeFilter === "all" || xevoProject?.filters.includes(activeFilter);

  return (
    <section className="site-container projects-gallery-section" aria-labelledby="all-projects-heading">
      <div className="section-title projects-section-heading">
        <span className="title-rule" />
        <div>
          <h2 id="all-projects-heading">All Projects</h2>
          <p>Real-world, production-ready applications with modern architecture and scalable solutions.</p>
        </div>
      </div>
      <div className="project-filter-list" role="group" aria-label="Filter projects by technology or category">
        {projectFilters.map((filter) => (
          <button
            className={`project-filter${activeFilter === filter.id ? " project-filter-active" : ""}`}
            key={filter.id}
            type="button"
            aria-pressed={activeFilter === filter.id}
            onClick={() => setActiveFilter(filter.id)}
          >
            {filter.icon ? <Icon name={filter.icon} size={18} /> : <span className="project-filter-grid-icon" aria-hidden="true"><i /><i /><i /><i /></span>}
            {filter.label}{filter.id === "all" ? ` (${projects.length})` : ""}
          </button>
        ))}
      </div>
      <div className="projects-page-grid" aria-live="polite" aria-atomic="false">
        {visibleProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
      </div>
      {showXevo && xevoProject && <XevoShowcase project={xevoProject} />}
    </section>
  );
}
