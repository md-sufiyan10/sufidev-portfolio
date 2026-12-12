import Icon from "@/components/common/icon";

export default function ContactBanner() {
  return (
    <section className="site-container contact-banner" id="contact" aria-labelledby="contact-heading">
      <div className="contact-illustration" aria-hidden="true"><Icon name="monitor" size={44} /><span>&lt;/&gt;</span></div>
      <div className="contact-copy"><h2 id="contact-heading">Have a project idea?</h2><p>Let&apos;s discuss and turn it into a real, working website.</p></div>
      <span className="button button-primary is-disabled" aria-disabled="true" title="Contact details will be added later">
        <Icon name="send" size={18} /> Get in Touch
      </span>
    </section>
  );
}
