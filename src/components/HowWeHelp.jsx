import clientCentricIcon from "../assets/Client-Centric.png";
import executionIcon from "../assets/Execution.png";
import excellenceIcon from "../assets/Excellence.png";
import processIcon from "../assets/process.png";

import "./HowWeHelp.css";

function HowWeHelp() {
  return (
    <section className="section-padding howwehelp-section">
      <div className="container-fluid">

        {/* Title */}
        <div className="row">
          <div className="banner-text1 text-center">
            <h3 className="banner-title">HOW WE HELP</h3>
            <p className="banner-subtitle">our clients better</p>
          </div>
        </div>

        {/* Highlights */}
        <div className="row project-highlights-four-row">

          <div className="col-12 col-md-3 project-highlights-four-single">
            <img
              className="how-we-help-icon"
              src={clientCentricIcon}
              alt="Client Centric Collaboration"
            />
            <h3 className="project-highlights-four-title">
              Client-Centric<br />Collaboration
            </h3>
            <p className="project-highlights-four-text">
              We work as an extension of the client's team, ensuring transparent
              communication, structured reporting, and data-driven decision-making
              throughout the project lifecycle.
            </p>
          </div>

          <div className="col-12 col-md-3 project-highlights-four-single">
            <img
              className="how-we-help-icon"
              src={executionIcon}
              alt="Consistent Execution"
            />
            <h3 className="project-highlights-four-title">
              Consistent Execution<br />Across Multiple Projects
            </h3>
            <p className="project-highlights-four-text">
              Our ability to manage multiple developments in parallel, while
              maintaining uniform standards, provides scalability and reliability
              for clients with expanding or diversified portfolios.
            </p>
          </div>

          <div className="col-12 col-md-3 project-highlights-four-single">
            <img
              className="how-we-help-icon"
              src={excellenceIcon}
              alt="Recognized Excellence"
            />
            <h3 className="project-highlights-four-title">
              Recognized<br />Excellence on Site
            </h3>
            <p className="project-highlights-four-text">
              Our projects consistently receive appreciation for Quality &amp;
              Safety from clients, consultants, vendors, and visiting industry
              professionals, reinforcing trust and long-term partnerships.
            </p>
          </div>

          <div className="col-12 col-md-3 project-highlights-four-single">
            <img
              className="how-we-help-icon"
              src={processIcon}
              alt="Process Driven Confidence"
            />
            <h3 className="project-highlights-four-title">
              Process-Driven<br />Confidence
            </h3>
            <p className="project-highlights-four-text">
              With well-documented SOPs, audited systems, and continuous process
              improvements, clients gain complete confidence that their projects
              are being executed with discipline, predictability, and care.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default HowWeHelp;
