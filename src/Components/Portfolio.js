import React, { Component } from "react";

class Portfolio extends Component {
  render() {
    const data = this.props.data;
    if (!data) return null;

    const projects = data.projects || [];

    return (
      <section id="portfolio">
        <div className="wrap reveal">
          <span className="eyebrow">Selected work</span>
            <h2 className="h2">Work that speaks in <em>revenue &amp; reliability.</em></h2>
            <p className="lead">
              A selection of live, production systems — from luxury hospitality booking
              to security platforms and commerce. Every entry below is deployed and in use.
            </p>
          <div className="work-grid">
            {projects.map((p, i) => {
              const featured = i === 0;
              return (
                  <a
                    key={p.title}
                    href={p.url}
                    target={p.url === "#" ? undefined : "_blank"}
                    rel="noreferrer"
                    className={`work-card ${featured ? "featured" : ""}`}
                  >
                    <div className="work-media">
                      <img
                        src={`images/portfolio/${p.image}`}
                        alt={p.title}
                        loading="lazy"
                        onError={(e) => { e.target.style.display = "none"; }}
                      />
                      {featured && <span className="work-flag">★ Featured build</span>}
                    </div>
                    <div className="work-body">
                      <span className="work-cat">{p.category}</span>
                      <h3>{p.title}</h3>
                      {p.description && <p>{p.description}</p>}
                      {p.tech && (
                        <div className="tech-row">
                          {p.tech.map((t) => <span key={t}>{t}</span>)}
                        </div>
                      )}
                      <span className="work-link">
                        Visit live site <i className="fa fa-external-link"></i>
                      </span>
                    </div>
                  </a>
              );
            })}
          </div>
        </div>
      </section>
    );
  }
}

export default Portfolio;
