import React, { Component } from "react";
import "./App.css";
import resumeData from "./resumeData.json";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import About from "./Components/About";
import Resume from "./Components/Resume";
import Contact from "./Components/Contact";
import Portfolio from "./Components/Portfolio";

class App extends Component {
  render() {
    return (
      <div className="App">
        <Header data={resumeData.main} />
        <main>
          <About data={resumeData.main} />
          <Resume data={resumeData.resume} />
          <Portfolio data={resumeData.portfolio} />
          <Contact data={resumeData.main} />
        </main>
        <Footer data={resumeData.main} />
      </div>
    );
  }
}

export default App;
