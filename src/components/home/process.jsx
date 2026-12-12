import Icon from "@/components/common/icon";

const steps = [
  { icon: "search", title: "Discover", description: "Understand requirements and project goals." },
  { icon: "file", title: "Plan", description: "Define features, tech stack and database design." },
  { icon: "code", title: "Develop", description: "Build with clean and maintainable code." },
  { icon: "cloud", title: "Deploy", description: "Deploy, test and ensure smooth performance." },
  { icon: "headset", title: "Support", description: "Ongoing support and small enhancements." },
];

export default function Process() {
  return (
    <section className="site-container content-section process-section" aria-labelledby="process-heading">
      <div className="section-title"><span className="title-rule" /><h2 id="process-heading">My Development Process</h2></div>
      <ol className="process-grid">
        {steps.map((step, index) => (
          <li className="process-step" key={step.title}>
            <span className="process-icon"><Icon name={step.icon} size={24} /></span>
            <div><h3>{step.title}</h3><p>{step.description}</p></div>
            {index < steps.length - 1 && <Icon className="process-arrow" name="arrow" size={20} />}
          </li>
        ))}
      </ol>
    </section>
  );
}
