import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/common/icon";

export default function ProjectsHero() {
  return (
    <section className="site-container projects-hero" aria-labelledby="projects-page-heading">
      <div className="projects-hero-copy">
        <p className="eyebrow"><Icon name="code" size={16} /> My Projects</p>
        <h1 id="projects-page-heading">My <span>Projects</span></h1>
        <p className="projects-hero-description">
          A collection of real-world applications and admin management systems I&apos;ve built using Java, Spring Boot, React, Next.js and modern web technologies.
        </p>
        <div className="projects-hero-actions">
          <span className="button button-primary is-disabled" aria-disabled="true" title="A verified GitHub profile URL has not been provided">
            <Icon name="github" size={18} /> View on GitHub <Icon name="arrow" size={16} />
          </span>
          <Link className="button button-outline" href="/#contact">
            <Icon name="send" size={17} /> Contact for Project
          </Link>
        </div>
      </div>
      <div className="projects-hero-art">
        <Image
          src="/images/projects/projects-hero-art.png"
          alt="Decorative laptop displaying project code beside a plant, books and SufiDev mug."
          fill
          priority
          sizes="(max-width: 760px) 100vw, 55vw"
        />
      </div>
    </section>
  );
}
