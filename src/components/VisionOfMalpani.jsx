import aboutGradientLine from "../assets/aboutGradientLinehorizontal.png";
import pmcLogo from "../assets/PMC-Logo.png";

import "./VisionOfMalpani.css";

function VisionOfMalpani() {
  return (
    <section className="section-padding the-etarnal-legacy vision-mission-section">
      <div className="container">
        <div className="row pb-5">

          <div className="col-12 mob-responsive vision-mission-left-outer">
            <div className="vision-mission-left text-center">

              <img
                src={aboutGradientLine}
                className="about-separator"
                alt="separator"
              />

              <img
                src={pmcLogo}
                className="pmc-logo"
                alt="PMC Logo"
              />

              <h3 className="banner-title vision-title">
                VISION OF MALPANI
              </h3>

              <p className="banner-subtitle">
                Project Management Consultancy
              </p>

              <p className="csr-text">
                To enable our clients to deliver successful projects with confidence-through
                predictable<br />
                delivery, superior quality, cost efficiency, and world-class safety.
              </p>

              <img
                src={aboutGradientLine}
                className="about-separator"
                alt="separator"
              />

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default VisionOfMalpani;
