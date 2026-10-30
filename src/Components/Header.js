import React, { Component } from "react";

class Header extends Component {
  constructor(props) {
    super(props);
    this.state = { open: false };
  }

  render() {
    const data = this.props.data;
    if (!data) return null;

    const name = data.name || "Ibangha Ike";
    const occupation = data.occupation || data.description || "Senior Full-Stack Developer";
    const github = data.github;
    const resumeLink = data.resumedownload;
    const firstName = name.split(" ")[0];

    return (
      <>
        <nav className="nav">
          <div className="nav-inner">
            <a className="brand" href="#home">
              <span className="brand-mark">I</span>
              <span>
                <span className="brand-name">{name}</span>
                <span className="brand-sub">FULL-STACK · CLOUD</span>
              </span>
            </a>
            <ul className={`nav-links ${this.state.open ? "open" : ""}`}>
              <li><a href="#home" onClick={() => this.setState({ open: false })}>Home</a></li>
              <li><a href="#about" onClick={() => this.setState({ open: false })}>About</a></li>
              <li><a href="#resume" onClick={() => this.setState({ open: false })}>Experience</a></li>
              <li><a href="#portfolio" onClick={() => this.setState({ open: false })}>Work</a></li>
              <li><a href="#contact" onClick={() => this.setState({ open: false })}>Contact</a></li>
            </ul>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <a href="#contact" className="btn btn-gold btn-sm nav-cta">Hire Me</a>
              <button
                className="mobile-toggle"
                aria-label="Toggle navigation"
                onClick={() => this.setState({ open: !this.state.open })}
              >
                <i className={`fa ${this.state.open ? "fa-close" : "fa-bars"}`}></i>
              </button>
            </div>
          </div>
        </nav>

        <header id="home" className="hero">
          <div className="hero-grid">
            <div className="reveal">
                <span className="hero-badge">
                  <span className="pulse"></span> Available for select projects
                </span>
                <h1>
                  {firstName} builds
                  <br />
                  software <em>worth paying for.</em>
                </h1>
                <p className="hero-sub">
                  I'm <strong>{name}</strong> — {occupation}. I design and ship
                  booking engines, SaaS platforms, and APIs that handle{" "}
                  <strong>real revenue and real users</strong> — including the luxury
                  reservation platform at <strong>cogapshotel.com</strong>.
                </p>
                <div className="hero-cta">
                  <a href="#portfolio" className="btn btn-gold">
                    View Selected Work <i className="fa fa-arrow-right"></i>
                  </a>
                  <a href={resumeLink} target="_blank" rel="noreferrer" className="btn btn-ghost">
                    <i className="fa fa-download"></i> Download Résumé
                  </a>
                  <a href={github} target="_blank" rel="noreferrer" className="btn btn-ghost">
                    <i className="fa fa-github"></i> GitHub
                  </a>
                </div>
                <div className="hero-stats">
                  <div className="stat"><b>5<span>+</span></b><small>Years shipping</small></div>
                  <div className="stat"><b>20<span>+</span></b><small>Projects live</small></div>
                  <div className="stat"><b>4.9<span>★</span></b><small>Client rating</small></div>
                </div>
            </div>

            <div className="hero-portrait">
                <div className="reveal" style={{ position: "relative" }}>
                  <div className="portrait-glow"></div>
                  <div className="portrait-frame">
                    <img src="images/profilepic.png" alt={name} />
                    <div className="portrait-caption">
                      <b>{name}</b>
                      <small>Senior Full-Stack Developer · Uyo, NG</small>
                    </div>
                  </div>
                  <div className="portrait-card">
                    <span className="tick"><i className="fa fa-check"></i></span>
                    <span>
                      <b>Production-grade delivery</b>
                      <small>React · Laravel · Node · AWS</small>
                    </span>
                  </div>
                </div>
            </div>
          </div>

          <div className="hero-scroll">Scroll<span></span></div>
        </header>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {["React", "Laravel", "Node.js", "AWS", "System Design", "Payments", "Booking Engines", "SaaS", "REST APIs", "TailwindCSS"].map((t, i) => (
              <span key={i}>{t} <i>✦</i>&nbsp;&nbsp;&nbsp;</span>
            ))}
            {["React", "Laravel", "Node.js", "AWS", "System Design", "Payments", "Booking Engines", "SaaS", "REST APIs", "TailwindCSS"].map((t, i) => (
              <span key={`b-${i}`}>{t} <i>✦</i>&nbsp;&nbsp;&nbsp;</span>
            ))}
          </div>
        </div>
      </>
    );
  }
}

export default Header;
