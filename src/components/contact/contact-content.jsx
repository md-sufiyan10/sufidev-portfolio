"use client";

import { useState } from "react";
import Icon from "@/components/common/icon";

const channels = [
  { name: "Email", detail: "sufiyanmohd466@gmail.com", href: "mailto:sufiyanmohd466@gmail.com", icon: "mail", tone: "orange" },
  { name: "WhatsApp", detail: "+91 9628081452", href: "https://wa.me/919628081452", icon: "message", tone: "green", external: true },
  { name: "LinkedIn", detail: "linkedin.com/in/msufi0786", href: "https://www.linkedin.com/in/msufi0786", icon: "linkedin", tone: "blue", external: true },
  { name: "GitHub", detail: "github.com/md-sufiyan10", href: "https://github.com/md-sufiyan10", icon: "github", tone: "dark", external: true },
];

function ContactForm() {
  const [feedback, setFeedback] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (isSubmitting || !form.reportValidity()) return;

    setIsSubmitting(true);
    setFeedback(null);

    try {
      const formData = new FormData(form);
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          subject: formData.get("subject"),
          message: formData.get("message"),
        }),
      });
      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.success) {
        throw new Error(result?.message || "Your message could not be sent. Please try again or use one of the contact links.");
      }

      form.reset();
      setFeedback({ type: "success", text: result.message || "Your message was sent successfully." });
    } catch (error) {
      setFeedback({
        type: "error",
        text: error instanceof Error && error.message
          ? error.message
          : "Your message could not be sent. Please try again or use one of the contact links.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-row">
        <label className="contact-field">
          <span>Full Name <b aria-hidden="true">*</b></span>
          <input autoComplete="name" name="name" placeholder="Enter your full name" required maxLength={100} />
        </label>
        <label className="contact-field">
          <span>Email Address <b aria-hidden="true">*</b></span>
          <input autoComplete="email" name="email" type="email" placeholder="Enter your email" required maxLength={254} />
        </label>
      </div>

      <label className="contact-field">
        <span>Subject <b aria-hidden="true">*</b></span>
        <select name="subject" defaultValue="" required>
          <option value="" disabled>Select a subject</option>
          <option>New Project</option>
          <option>Website &amp; Dashboard</option>
          <option>Maintenance &amp; Support</option>
          <option>Collaboration</option>
          <option>Other</option>
        </select>
      </label>

      <label className="contact-field">
        <span>Message <b aria-hidden="true">*</b></span>
        <textarea name="message" rows={5} placeholder="Tell me about your project, requirement or idea..." required minLength={10} maxLength={5000} />
      </label>

      <button className="button button-primary contact-submit" type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
        <Icon name="send" size={17} /> {isSubmitting ? "Sending..." : "Send Message"}
      </button>
      {feedback && <p className={`contact-feedback contact-feedback-${feedback.type}`} role={feedback.type === "error" ? "alert" : "status"} aria-live="polite">{feedback.text}</p>}
    </form>
  );
}

export function ContactChannels() {
  return (
    <section className="contact-connect-card" id="connect" aria-labelledby="contact-connect-heading">
      <div className="section-title section-title-small">
        <span className="title-rule" aria-hidden="true" />
        <div><h2 id="contact-connect-heading">Let&apos;s Connect</h2><p>You can also reach out through these channels.</p></div>
      </div>
      <ul className="contact-channel-list">
        {channels.map((channel) => (
          <li key={channel.name}>
            <a className="contact-channel" href={channel.href} target={channel.external ? "_blank" : undefined} rel={channel.external ? "noreferrer" : undefined} aria-label={`${channel.name}: ${channel.detail}`}>
            <span className={`contact-channel-icon contact-channel-${channel.tone}`}><Icon name={channel.icon} size={22} /></span>
            <span className="contact-channel-copy"><strong>{channel.name}</strong><small>{channel.detail}</small></span>
            <Icon className="contact-channel-external" name={channel.external ? "external" : "arrow"} size={15} />
            </a>
          </li>
        ))}
      </ul>
      <div className="contact-facts">
        <div className="contact-fact contact-fact-location"><Icon name="pin" size={22} /><span><strong>Location</strong><small>Noida, Uttar Pradesh, India</small></span></div>
        <div className="contact-fact"><Icon name="clock" size={22} /><span><strong>Availability</strong><small>Available for freelance projects</small></span></div>
      </div>
    </section>
  );
}

export function ContactFormSection() {
  return (
    <section className="site-container contact-main-grid" aria-label="Contact form and contact information">
      <div className="contact-form-card" id="contact-form">
        <div className="contact-form-heading">
          <span className="contact-form-heading-icon"><Icon name="mail" size={27} /></span>
          <div><h2>Send Me a Message</h2><p>Fill out the form below and I&apos;ll get back to you as soon as possible.</p></div>
        </div>
        <ContactForm />
      </div>
      <ContactChannels />
    </section>
  );
}

const discussionTopics = [
  { icon: "code", title: "New Project", description: "Build a new website or web application from scratch.", tone: "orange" },
  { icon: "layers", title: "Website & Dashboard", description: "Business website with admin panel and management system.", tone: "blue" },
  { icon: "tools", title: "Maintenance & Support", description: "Updates, bug fixes, performance optimization and ongoing support.", tone: "green" },
  { icon: "briefcase", title: "Collaboration", description: "Freelance work, part-time opportunities or long-term collaboration.", tone: "violet" },
];

export function DiscussionTopics() {
  return (
    <section className="site-container contact-topics-section" aria-labelledby="contact-topics-heading">
      <div className="contact-centered-heading">
        <div className="contact-centered-title"><span className="title-rule" aria-hidden="true" /><h2 id="contact-topics-heading">What Can We Discuss?</h2><span className="title-rule" aria-hidden="true" /></div>
        <p>Feel free to reach out for any of the following:</p>
      </div>
      <ul className="contact-topics-grid">
        {discussionTopics.map((topic) => (
          <li className={`contact-topic contact-topic-${topic.tone}`} key={topic.title}>
            <Icon name={topic.icon} size={34} />
            <h3>{topic.title}</h3>
            <p>{topic.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ContactFinalBanner() {
  return (
    <section className="site-container contact-final-banner" aria-labelledby="contact-final-heading">
      <div className="contact-final-icon" aria-hidden="true"><Icon name="monitor" size={48} /><span>&lt;/&gt;</span></div>
      <div className="contact-final-copy"><h2 id="contact-final-heading">Ready to start your project?</h2><p>Let&apos;s discuss your requirements and build a solution together.</p></div>
      <a className="button button-primary" href="#contact-form"><Icon name="send" size={17} /> Get a Free Consultation <Icon name="arrow" size={15} /></a>
    </section>
  );
}
