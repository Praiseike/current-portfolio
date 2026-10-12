import React, { Component } from "react";

class About extends Component {
  render() {
    const data = this.props.data;
    if (!data) return null;

    const phone = data.phone;
    const email = data.email;
    const resumeDownload = data.resumedownload;
    const addr = data.address || {};
    const location = [addr.street, addr.city, addr.state].filter(Boolean).join(", ");

    const values = [
      { icon: "fa-bolt", title: "Revenue-focused", text: "I optimize for bookings, conversions, and uptime — not just clean code." },
      { icon: "fa-shield", title: "Secure by default", text: "Hardened auth, validated inputs, safe payments. Production discipline." },
      { icon: "fa-cloud", title: "Cloud-native", text: "AWS, Azure, and GCP deployments with CI/CD and real observability." },
      { icon: "fa-diamond", title: "Premium finish", text: "Luxury-grade UI detail — spacing, typography, and motion done right." },
    ];

    return (
      <section id="about">
        <div className="wrap reveal">
          <span className="eyebrow">About</span>
            <h2 className="h2">An engineer with <em>owner mentality.</em></h2>
            <div className="about-grid">
              <div className="about-card">
                <h3>Contact &amp; credentials</h3>
                <ul className="contact-list">
                  <li><i className="fa fa-map-marker"></i><span>{location}</span></li>
                  <li><i className="fa fa-phone"></i><a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a></li>
                  <li><i className="fa fa-envelope"></i><a href={`mailto:${email}`}>{email}</a></li>
                  <li><i className="fa fa-github"></i><a href={data.github} target="_blank" rel="noreferrer">github.com/praiseike</a></li>
                </ul>
                <div style={{ marginTop: 22, display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <a href={resumeDownload} target="_blank" rel="noreferrer" className="btn btn-gold btn-sm">
                    <i className="fa fa-download"></i> Résumé
                  </a>
                  <a href="#contact" className="btn btn-ghost btn-sm">Let's talk</a>
                </div>
              </div>
              <div className="about-copy">
                <p>
                  Hello — I'm <strong>Ibangha Ike</strong>. For the past 5+ years I've
                  built and maintained systems people depend on: a{" "}
                  <strong>luxury hotel booking engine (Cogaps Hotel)</strong>, a national{" "}
                  <strong>security platform (GuardUp)</strong>, analytics dashboards,
                  and e-commerce storefronts.
                </p>
                <p>
                  My core stack is <strong>React, Laravel/PHP, and Node.js</strong> backed
                  by MySQL/PostgreSQL and deployed on <strong>AWS, Azure, and GCP</strong>.
                  Clients hire me when they need someone who can own a project end-to-end —
                  architecture, API design, interface polish, deployment, and support.
                </p>
                <div className="value-grid">
                  {values.map((v) => (
                    <div className="value" key={v.title}>
                      <i className={`fa ${v.icon}`}></i>
                      <b>{v.title}</b>
                      <p>{v.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
        </div>
      </section>
    );
  }
}

export default About;
