import Icon from "@/components/common/icon";

export default function Education() {
  return (
    <section className="site-container about-section" aria-labelledby="education-heading">
      <div className="section-title section-title-small">
        <span className="title-rule" />
        <div>
          <h2 id="education-heading">Education</h2>
          <p>My academic background.</p>
        </div>
      </div>
      <article className="education-card">
        <div className="education-icon" aria-hidden="true"><Icon name="file" size={26} /></div>
        <div className="education-divider" aria-hidden="true" />
        <div className="education-copy">
          <h3>B.Tech in Computer Science &amp; Engineering</h3>
          <p>Abhinav Hi-Tech College of Engineering, Hyderabad (JNTU)</p>
        </div>
        <span className="education-period"><Icon name="file" size={15} /> 2016 – 2020</span>
      </article>
    </section>
  );
}
