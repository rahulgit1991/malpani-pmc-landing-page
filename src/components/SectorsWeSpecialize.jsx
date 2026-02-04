import './SectorsWeSpecialize.css';
import Offices from "../assets/Offices.png";
import Housing from "../assets/Housing.png"
import Factories from "../assets/Factories.png";
import Campuses from "../assets/Campuses.png";
import Hotels from "../assets/Hotels.png";
import Retail from "../assets/Retail.png";
import Education from "../assets/Education.png";
import RecreationCenters from "../assets/Recreation-Centers.png";
import aboutGradientLinehorizontal from "../assets/aboutGradientLinehorizontal.png";


function SectorsWeSpecialize() {
  return (
    <section className="section-padding the-etarnal-legacy vision-mission-section sectore-we-specialize">
      
      {/* Heading */}
      <div className="container-fluid">
        <div className="row">
          <div className="banner-text1 text-center">
            <h3 className="banner-title">SECTORS WE</h3>
            <h3 className="banner-subtitle">specialize in</h3>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container">
        <div className="row pb-5">

          <div className="col-6 col-md-3 mob-responsive our-mission-text vision-mission-left-outer">
            <div className="vision-mission-left">
              <img className="how-we-help-icon" src={Offices} alt="Offices" />
              <h3 className="sector-title">Offices</h3>

              <img
                src={aboutGradientLinehorizontal}
                className="about-separator desktop-only"
                alt=""
              />

              <img className="how-we-help-icon" src={RecreationCenters} alt="Recreation Centers" />
              <h3 className="sector-title">Recreation Centers</h3>
            </div>
          </div>

          <div className="col-6 col-md-3 mob-responsive our-mission-text vision-mission-right-outer">
            <div className="vision-mission-right">
              <img className="how-we-help-icon" src={Housing} alt="Housing" />
              <h3 className="sector-title">Housing</h3>

              <img
                src={aboutGradientLinehorizontal}
                className="about-separator desktop-only"
                alt=""
              />

              <img className="how-we-help-icon" src={Factories} alt="Factories" />
              <h3 className="sector-title">Factories</h3>
            </div>
          </div>

          <div className="col-6 col-md-3 mob-responsive our-mission-text vision-mission-right-outer">
            <div className="vision-mission-right">
              <img className="how-we-help-icon" src={Campuses} alt="Campuses" />
              <h3 className="sector-title">Campuses</h3>

              <img
                src={aboutGradientLinehorizontal}
                className="about-separator desktop-only"
                alt=""
              />

              <img className="how-we-help-icon" src={Education} alt="Education" />
              <h3 className="sector-title">Education</h3>
            </div>
          </div>

          <div className="col-6 col-md-3 mob-responsive our-mission-text vision-mission-right-outer">
            <div className="vision-mission-right">
              <img className="how-we-help-icon" src={Hotels} alt="Hotels" />
              <h3 className="sector-title">Hotels</h3>

              <img
                src={aboutGradientLinehorizontal}
                className="about-separator desktop-only"
                alt=""
              />

              <img className="how-we-help-icon" src={Retail} alt="Retail" />
              <h3 className="sector-title">Retail</h3>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default SectorsWeSpecialize;
