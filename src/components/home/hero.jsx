import Icon from "@/components/common/icon";

const codeLines = [
  ["public class ", "BookingAppController {"],
  ["  @PostMapping", "(\"/projects\")"],
  ["  public ResponseEntity", "<Project>"],
  ["    return ", "ResponseEntity.ok(project);"],
  ["  }", ""],
  ["}", ""],
];

function HeroArtwork() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="hero-glow" />
      <div className="plant">
        <i /><i /><i /><i /><i />
        <span className="plant-pot" />
      </div>
      <div className="coffee-mug">
        <span className="mug-handle" />
        <span className="mug-mark">&lt;/&gt;</span>
      </div>
      <div className="laptop">
        <div className="laptop-screen">
          <div className="code-topbar"><span /><span /><span /><b>DatingAppController.java</b></div>
          <div className="code-editor">
            <span className="line-numbers">1<br />2<br />3<br />4<br />5<br />6</span>
            <code>
              {codeLines.map(([start, end], index) => (
                <span className="code-line" key={`${start}-${index}`}>
                  <em>{start}</em>{end}
                </span>
              ))}
            </code>
          </div>
        </div>
        <div className="laptop-base" />
      </div>
      <div className="tech-note">
        <span><b>✓</b> Java</span>
        <span><b>✓</b> Spring Boot</span>
        <span><b>✓</b> Next.js</span>
        <span><b>✓</b> MySQL</span>
        <span><b>✓</b> Freelancing</span>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="site-container hero" id="home" aria-labelledby="hero-heading">
      <div className="hero-copy">
        <p className="eyebrow"><Icon name="code" size={17} /> Java Backend Developer <span>·</span> Full-Stack Web Developer</p>
        <h1 id="hero-heading">
          Building Scalable Backends &amp; Modern <span className="accent-plain">Web Experiences</span>
        </h1>
        <p className="hero-description">
          I&apos;m Mohd Sufiyan, a Software Engineer with experience in Java, Spring Boot and modern web technologies. I build reliable, secure and user-friendly web applications, and also work on freelance website projects for businesses.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            View My Work <Icon name="arrow" size={18} />
          </a>
          <span className="button button-outline is-disabled" aria-disabled="true" title="GitHub profile link will be added later">
            <Icon name="github" size={19} /> GitHub
          </span>
        </div>
      </div>
      <HeroArtwork />
    </section>
  );
}
