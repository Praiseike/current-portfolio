import React, { Component } from "react";

class Contact extends Component {
  constructor(props) {
    super(props);
    this.state = { name: "", email: "", subject: "", message: "", sent: false };
  }

  handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, subject, message } = this.state;
    const to = (this.props.data && this.props.data.email) || "praiseike@gmail.com";
    const href =
      `mailto:${to}?subject=${encodeURIComponent(subject || `Project inquiry from ${name}`)}` +
      `&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`;
    window.location.href = href;
    this.setState({ sent: true });
  };

  render() {
    const data = this.props.data;
    if (!data) return null;

    const email = data.email;
    const socials = data.social || [];

    return (
      <section id="contact" className="contact-section">
        <div className="wrap reveal">
          <span className="eyebrow">Contact</span>
            <h2 className="h2">Let's build something <em>worth launching.</em></h2>
            <div className="contact-grid">
              <div className="contact-info">
                <h3>Have a role or project in mind? <em>My inbox is open.</em></h3>
                <p>
                  {data.contactmessage || "I typically respond within 24 hours. Serious inquiries only — I take on a small number of projects to guarantee quality."}
                </p>
                <a className="big-mail" href={`mailto:${email}`}>{email}</a>
                <p style={{ margin: "0 0 6px" }}>{data.phone} · {(data.address || {}).city}, {(data.address || {}).state}</p>
                <div className="social-row">
                  {socials.map((s) => (
                    <a key={s.name} href={s.url} target="_blank" rel="noreferrer" title={s.name}>
                      <i className={s.className}></i>
                    </a>
                  ))}
                </div>
              </div>
              <form className="form-card" onSubmit={this.handleSubmit}>
                <div className="form-2col">
                  <div className="field">
                    <label htmlFor="contactName">Name *</label>
                    <input
                      id="contactName" type="text" required placeholder="Jane Cooper"
                      value={this.state.name}
                      onChange={(e) => this.setState({ name: e.target.value })}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="contactEmail">Email *</label>
                    <input
                      id="contactEmail" type="email" required placeholder="jane@company.com"
                      value={this.state.email}
                      onChange={(e) => this.setState({ email: e.target.value })}
                    />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="contactSubject">Subject</label>
                  <input
                    id="contactSubject" type="text" placeholder="Booking platform / Full-time role / …"
                    value={this.state.subject}
                    onChange={(e) => this.setState({ subject: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label htmlFor="contactMessage">Message *</label>
                  <textarea
                    id="contactMessage" required placeholder="Tell me about your timeline, budget, and goals…"
                    value={this.state.message}
                    onChange={(e) => this.setState({ message: e.target.value })}
                  />
                </div>
                <button type="submit" className="btn btn-gold" style={{ width: "100%", justifyContent: "center" }}>
                  Send Message <i className="fa fa-paper-plane"></i>
                </button>
                {this.state.sent && (
                  <p className="form-note">✓ Opening your email client — or reach me directly at {email}.</p>
                )}
                {!this.state.sent && (
                  <p className="form-note">Prefer email? Write directly — no forms, no waiting.</p>
                )}
              </form>
            </div>
        </div>
      </section>
    );
  }
}

export default Contact;
