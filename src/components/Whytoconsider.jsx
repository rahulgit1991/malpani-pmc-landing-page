import "./Whytoconsider.css";
import aboutGradientLine from "../assets/aboutGradientLinevertical.png";
import aboutGradientLineL from "../assets/aboutGradientLinehorizontalleft.png";
import aboutGradientLineR from "../assets/aboutGradientLinehorizontalright.png";
import aboutGradientLinemob from "../assets/aboutGradientLinehorizontalfull.png";

function Whytoconsider() {
  return (
    <section className="section-padding why-consider-section">
      <div className="container">
        <div className="row">

          {/* Left Column - Main Title */}
          <div className="col-12 col-md-4 d-flex align-items-center justify-content-center mb-4 mb-md-0">
            <div className="banner-text1 text-center">
              <h3 className="banner-title">WHY YOU SHOULD</h3>
              <p className="banner-subtitle">consider us</p>
            </div>
          </div>

          {/* Right Column - Details */}
          <div className="col-12 col-md-8">
            <div className="row">

              {/* Left Sub-column */}
              <div className="col-12 col-md-6 mb-4 mb-md-0 padding-r-0">
                <div className="vision-mission-left">

                  <h3 className="custom-consider-title">Proven Expertise<br />Across Portfolios</h3>
                  <p className="custom-consider-text">
                    Our team has successfully managed residential, commercial, mixed-use, business parks, and large-scale industrial developments,
                    demonstrating adaptability, technical depth, and sectoral insight.
                  </p>

                  {/* Separator Images */}
                  <img src={aboutGradientLinemob} className="about-separator mob-only" alt="separator" />
                  <div className="mob-only-vision-text">
                    <h3 className="custom-consider-title mob-only">
                      Industry-Recognized Quality<br />& Safety Standards
                    </h3>
                    <p className="custom-consider-text mob-only">
                      We have consistently achieved 8.7 out of 10 ratings in Quality & Safety audits conducted by Bureau Veritas, 
                      an internationally recognized third-party auditor, across all participating projects since inception.
                    </p>
                  </div>
                  <img src={aboutGradientLinemob} className="about-separator mob-only" alt="separator" />
                  <img src={aboutGradientLineL} className="about-separator desktop-only" alt="separator" />

                  <h3 className="custom-consider-title">Award-Winning<br />Performance</h3>
                  <p className="custom-consider-text">
                    Our completed and ongoing projects have received multiple industry awards, reflecting our commitment to excellence, innovation, and dependable delivery.
                  </p>
                </div>
              </div>

              {/* Right Sub-column */}
              <div className="col-12 col-md-6  padding-l-0">
                <div className="vision-mission-right vision-mission-right-outer">
                  <img src={aboutGradientLinemob} className="about-separator mob-only" alt="separator" />
                  
                  <h3 className="custom-consider-title desktop-only">
                    Industry-Recognized Quality<br />& Safety Standards
                  </h3>
                  <p className="custom-consider-text desktop-only">
                    We have consistently achieved 8.7 out of 10 ratings in Quality & Safety audits conducted by Bureau Veritas, 
                    an internationally recognized third-party auditor, across all participating projects since inception.
                  </p>

                  <img src={aboutGradientLineR} className="about-separator desktop-only" alt="separator" />
                  <h3 className="custom-consider-title">Trusted by the<br />Industry</h3>
                  <p className="custom-consider-text">
                    Our established systems, governance models, and execution discipline have resulted in growing demand from other organizations within the industry
                    to manage their projects — an endorsement of our credibility and proven capability.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Whytoconsider;
