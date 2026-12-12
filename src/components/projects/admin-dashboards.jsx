import Image from "next/image";
import Icon from "@/components/common/icon";
import { adminDashboards } from "@/components/projects/project-data";

export default function AdminDashboards() {
  return (
    <section className="site-container admin-dashboards-section" aria-labelledby="admin-dashboards-heading">
      <div className="admin-dashboards-heading">
        <div className="admin-heading-icon"><Icon name="monitor" size={31} /></div>
        <h2 id="admin-dashboards-heading">Admin Dashboards &amp; Management Systems</h2>
        <p>Custom-built admin panels to manage business operations, users, content and processes efficiently.</p>
      </div>
      <div className="admin-dashboard-grid">
        {adminDashboards.map((dashboard) => (
          <article className={`admin-dashboard-card brand-${dashboard.brand}`} key={dashboard.id}>
            <div className="admin-dashboard-preview">
              <Image src={dashboard.image} alt={dashboard.alt} fill sizes="(max-width: 760px) 100vw, (max-width: 1050px) 50vw, 30vw" />
            </div>
            <div className="admin-dashboard-title">
              <span className="admin-dashboard-icon"><Icon name={dashboard.icon} size={24} /></span>
              <h3>{dashboard.title}</h3>
            </div>
            <p className="admin-dashboard-description">{dashboard.description}</p>
            <ul className="admin-feature-list">
              {dashboard.features.map((feature) => <li key={feature}><Icon name="check" size={15} />{feature}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
