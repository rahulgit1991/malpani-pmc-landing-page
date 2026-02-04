import "./Banner.css";
import desktopBanner from "../assets/banner/PMC-Desktop-Banner.png";
import mobileBanner from "../assets/banner/PMC-Mobile-Banner.png";

function Banner() {
  return (
    <section className="banner position-relative">
      {/* Desktop Banner */}
      <div className="banner-image desktop-banner"></div>

      {/* Mobile Banner */}
      <div className="banner-image mobile-banner"></div>

      {/* Text Overlay */}
      <div className="banner-content container text-center">
        <h3 class="project-listing-banner-title">PROJECT MANAGEMENT CONSULTANCY
        <p class="banner-subtitle">managed to perfection</p>
        </h3>
        {/* <h1 className="banner-title">Premium Interior Solutions</h1>
        <p className="banner-subtitle">
          Crafted for elegance, built for durability
        </p>
        <button className="btn btn-dark mt-3">
          Explore Collection
        </button> */}
      </div>
    </section>
  );
}

export default Banner;
