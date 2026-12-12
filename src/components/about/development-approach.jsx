import Icon from "@/components/common/icon";

const steps = [
  { title: "Understand Requirements", description: "Clearly understand the business need and goals.", icon: "search" },
  { title: "Design Maintainable Solutions", description: "Plan a clean, scalable and maintainable design.", icon: "layers" },
  { title: "Build & Test Carefully", description: "Develop with clean code and test to ensure quality.", icon: "code" },
  { title: "Deliver & Support", description: "Deploy the solution and provide ongoing support.", icon: "rocket" },
];

export default function DevelopmentApproach() {
  return (
    <section className="site-container about-section approach-section" aria-labelledby="approach-heading">
      <div className="section-title section-title-small">
        <span className="title-rule" />
        <div>
          <h2 id="approach-heading">How I Approach Development</h2>
          <p>A simple and practical approach to turn requirements into a reliable, high-quality solution.</p>
        </div>
      </div>
      <ol className="approach-grid">
        {steps.map((step, index) => (
          <li className="approach-step" key={step.title}>
            <article className="approach-card">
              <Icon name={step.icon} size={25} />
              <div><h3>{step.title}</h3><p>{step.description}</p></div>
            </article>
            {index < steps.length - 1 && <Icon className="approach-arrow" name="arrow" size={17} />}
          </li>
        ))}
      </ol>
    </section>
  );
}
