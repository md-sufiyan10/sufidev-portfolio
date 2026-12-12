import Image from "next/image";

export default function ProjectPreview({ type, title, subtitle, image }) {
  return (
    <div className={"project-preview preview-" + type} aria-hidden="true">
      {type === "talent" && (
        <div className="preview-art talent-art">
          <div className="art-brand"><span className="talent-mark">N</span><b>Novel Talent</b><i>Find your fit</i></div>
          <div className="talent-copy"><small>TRUSTED RECRUITMENT PARTNER</small><strong>Connecting talent<br /><em>with opportunities</em></strong><span>Find your next role</span><b>View open positions <i>→</i></b></div>
          <div className="talent-people"><span className="talent-person person-one"><i /></span><span className="talent-person person-two"><i /></span><div className="job-card"><b>Product Designer</b><small>Remote · Full time</small><span>View opening <i>↗</i></span></div><span className="talent-spark">✦</span></div>
          <span className="talent-orbit orbit-one" /><span className="talent-orbit orbit-two" />
        </div>
      )}
      {type === "coretech" && (
        <div className="preview-art coretech-art">
          <div className="coretech-copy"><small>CORETECH IT SOLUTIONS</small><strong>Laptops, desktops<br />& hardware repair</strong><span>Reliable tech. Expert service.</span><b>Shop computers <i>→</i></b></div>
          <div className="laptop-scene"><div className="laptop-screen"><div className="screen-glow"><span /><i /></div><div className="screen-base" /></div><div className="device-tile device-one"><span>⌁</span><b>SSD</b></div><div className="device-tile device-two"><span>⌨</span><b>Gear</b></div><span className="hardware-spark">✦</span></div>
          <div className="coretech-foot"><span>✦</span> Laptop · Desktop · Repair</div>
        </div>
      )}
      {type === "exam" && (
        <div className="preview-art exam-art">
          <div className="exam-copy"><small>LEARN · PRACTICE · ACHIEVE</small><strong>Online examination<br />platform</strong><span>Take exams. Track your progress.</span></div>
          <div className="exam-dashboard"><div className="exam-top"><span>My learning</span><b>•••</b></div><div className="exam-sheet"><div className="sheet-check">✓</div><div><b>Mathematics</b><span>12 of 20 questions</span><i><em /></i></div></div><div className="exam-row"><span>Recent result</span><b>84%</b></div></div>
          <div className="grad-cap"><span /><i /></div><span className="exam-star star-one">✦</span><span className="exam-star star-two">✦</span>
        </div>
      )}
      {type === "xevo" && <Image className="xevo-home-preview-image" src={image} alt="" fill sizes="(max-width: 760px) 100vw, 33vw" />}
      {!(["talent", "coretech", "exam", "xevo"].includes(type)) && <div className="preview-art preview-fallback"><b>{title}</b><span>{subtitle}</span></div>}
    </div>
  );
}

