import React, { Component } from "react";

class Footer extends Component {
  render() {
    const data = this.props.data;
    if (!data) return null;
    const year = new Date().getFullYear();

    return (
      <footer>
        <div className="foot">
          <p>© {year} <b>{data.name || "Ibangha Ike"}</b> · Senior Full-Stack Developer · Built with precision in Nigeria 🇳🇬</p>
          <a className="to-top" title="Back to top" href="#home">
            <i className="fa fa-arrow-up"></i>
          </a>
        </div>
      </footer>
    );
  }
}

export default Footer;
