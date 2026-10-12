import React, { Component } from "react";

class Resume extends Component {
  render() {
    const data = this.props.data;
    if (!data) return null;

    const work = (data.work || []).map((job) => (
      <div className="job" key={job.company}>
        <div className="job-top">
          <div>
            <h3>{job.company}</h3>
            <div className="role">{job.title}</div>
          </div>
          <time>{job.years}</time>
        </div>
        <p>{job.description}</p>
      </div>
    ));

    const skills = (data.skills || []).map((s) => (
      <div className="skill" key={s.name}>
        <div className="skill-head">
          <span>{s.name}</span>
          <span>{s.level}</span>
        </div>
        <div className="bar">
          <i style={{ width: s.level }}></i>
        </div>
      </div>
    ));

    const education = (data.education || []).map((e) => (
      <div key={e.school}>
        <h4>{e.school}</h4>
        <small>{e.degree} · {e.graduated}</small>
        <p>{e.description}</p>
      </div>
    ));

    return (
      <section id="resume" className="exp-section">
        <div className="wrap reveal">
          <span className="eyebrow">Experience</span>
            <h2 className="h2">Where I've delivered <em>real outcomes.</em></h2>
            <p className="lead">{data.skillmessage}</p>
            <div className="two-col">
              <div>
                <div className="timeline">{work}</div>
                {education.length > 0 && <div className="edu">{education}</div>}
              </div>
              <aside className="skills-panel">
                <h3>Core stack</h3>
                <p>What I reach for in production — and how deep it goes.</p>
                {skills}
              </aside>
            </div>
        </div>
      </section>
    );
  }
}

export default Resume;
