import Icon from "@/components/common/icon";
import Link from "next/link";

const codeRows = [
  ["public class ", "AboutMe {"],
  ["  private String ", 'name = "Mohd Sufiyan";'],
  ["  private String ", 'role = "Java Developer";'],
  ["  private String ", 'focus = "Backend & Full-Stack";'],
  ["}", ""],
];

function AboutArtwork() {
  return (
    <div className="about-art" aria-hidden="true">
      <div className="about-art-glow" />
      <div className="about-plant"><i /><i /><i /><i /><span /></div>
      <div className="about-mug"><span>&lt;/&gt;</span></div>
      <div className="about-laptop">
        <div className="about-screen">
          <div className="about-screen-bar"><i /><i /><i /><b>AboutMe.java</b></div>
          <pre>{codeRows.map(([keyword, value], index) => (
            <code key={index}><em>{keyword}</em>{value}<br /></code>
          ))}</pre>
        </div>
        <div className="about-laptop-base" />
      </div>
      <div className="about-books">
        <span>Java</span><span>Spring Boot</span><span>Next.js</span><span>MySQL</span>
      </div>
      <div className="about-lamp"><i /><span /></div>
    </div>
  );
}

export default function AboutHero() {
  return (
    <section className="site-container about-hero" aria-labelledby="about-heading">
      <div className="about-hero-copy">
        <p className="eyebrow"><Icon name="code" size={16} /> About Me</p>
        <h1 id="about-heading">A little about <span className="accent-underline">me</span></h1>
        <p className="about-intro">
          I&apos;m Mohd Sufiyan, a Java Backend Developer and Full-Stack Web Developer focused on building reliable backend systems and modern web experiences.
        </p>
        <div className="about-hero-actions">
          <Link className="button button-primary" href="/#contact">Let&apos;s Work Together <Icon name="arrow" size={17} /></Link>
          <Link className="button button-outline" href="/#projects">View Projects <Icon name="arrow" size={17} /></Link>
        </div>
      </div>
      <AboutArtwork />
    </section>
  );
}
