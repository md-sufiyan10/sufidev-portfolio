import Link from "next/link";
import Icon from "@/components/common/icon";

const codeRows = [
  ["String journey = ", '"PSPL → Learning → Chetu";'],
  ["String role = ", '"Java Backend Developer";'],
  ["return ", '"Continuous Learning & Growth";'],
];

function ExperienceArtwork() {
  return (
    <div className="experience-art" aria-hidden="true">
      <div className="experience-art-glow" />
      <div className="experience-plant"><i /><i /><i /><i /><span /></div>
      <div className="experience-mug"><span>&lt;/&gt;</span></div>
      <div className="experience-laptop">
        <div className="experience-screen">
          <div className="experience-screen-bar"><i /><i /><i /><b>Experience.java</b></div>
          <pre>{codeRows.map(([keyword, value]) => <code key={keyword}><em>{keyword}</em>{value}<br /></code>)}</pre>
        </div>
        <div className="experience-laptop-base" />
      </div>
      <div className="experience-books"><span>Java</span><span>Spring Boot</span><span>REST APIs</span><span>MySQL</span></div>
      <div className="experience-lamp"><i /><span /></div>
    </div>
  );
}

export default function ExperienceHero() {
  return (
    <section className="site-container experience-hero" aria-labelledby="experience-heading">
      <div className="experience-hero-copy">
        <p className="eyebrow"><Icon name="code" size={16} /> Experience</p>
        <h1 id="experience-heading">My Professional <span className="experience-heading-accent">Experience</span></h1>
        <p className="experience-intro">
          My journey includes professional experience at PSPL, a career transition with further learning, technical training, and my current Java Backend Developer role at Chetu.
        </p>
        <div className="experience-hero-actions">
          <Link className="button button-primary" href="#professional-journey">View My Journey <Icon name="arrow" size={17} /></Link>
          <Link className="button button-outline" href="/#projects"><Icon name="layers" size={17} /> View Projects</Link>
        </div>
      </div>
      <ExperienceArtwork />
    </section>
  );
}
