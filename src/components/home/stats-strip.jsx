import Icon from "@/components/common/icon";

const stats = [
  { icon: "briefcase", value: "2+ Years", label: "Professional Experience" },
  { icon: "building", value: "Currently at Chetu", label: "Java Backend Developer" },
  { icon: "monitor", value: "4+", label: "Real-World Projects" },
  { icon: "users", value: "Open for", label: "Freelance Projects" },
];

export default function StatsStrip() {
  return (
    <section className="site-container stats-strip" aria-label="Professional highlights">
      {stats.map((item) => (
        <div className="stat-item" key={item.value}>
          <span className="stat-icon"><Icon name={item.icon} size={24} /></span>
          <span className="stat-copy"><strong>{item.value}</strong><span>{item.label}</span></span>
        </div>
      ))}
    </section>
  );
}
