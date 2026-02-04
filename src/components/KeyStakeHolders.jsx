import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import balasahebImg from "../assets/MrBalasahebBabar.png";
import rupaliImg from "../assets/MrsRupaliNimbalkar.png";
import prashantImg from "../assets/MrPrashantKhivansara.png";
import nitinImg from "../assets/MrNitinJadhav.png";

import "./KeyStakeHolders.css";

const stakeholders = [
  {
    name: "Mr. Balasaheb Babar",
    role: "COO",
    image: balasahebImg,
  },
  {
    name: "Mrs. Rupali Nimbalkar",
    role: "SR. VP. REAL ESTATE",
    image: rupaliImg,
  },
  {
    name: "Mr. Prashant Khivansara",
    role: "VP PROJECTS",
    image: prashantImg,
  },
  {
    name: "Mr. Nitin Jadhav",
    role: "VP – REAL ESTATE | FOUNDING MEMBER",
    image: nitinImg,
  },
];

function KeyStakeHolders() {
  return (
    <section className="section-padding our-team-section">
      <div className="container-fluid">

        {/* Title */}
        <div className="row">
          <div className="banner-text1 text-center">
            <h3 className="banner-title">KEY STAKE HOLDERS</h3>
          </div>
        </div>

        {/* DESKTOP GRID */}
        <div className="row d-none d-md-flex our-team-desktop">
          {stakeholders.map((item, index) => (
            <div key={index} className="col-3 project-stakeholder">
              <img src={item.image} alt={item.name} className="stakeholder-img" />
              <h3 className="projects-list-title">{item.name}</h3>
              <p className="our-team-position">{item.role}</p>
            </div>
          ))}
        </div>

        {/* MOBILE SLIDER */}
        <div className="d-block d-md-none our-team-mobile">
          <Swiper
            modules={[Pagination]}
            pagination={{ clickable: true }}
            spaceBetween={20}
            slidesPerView={1}
          >
            {stakeholders.map((item, index) => (
              <SwiperSlide key={index}>
                <div className="project-stakeholder text-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="stakeholder-img"
                  />
                  <h3 className="projects-list-title">{item.name}</h3>
                  <p className="our-team-position">{item.role}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>
    </section>
  );
}

export default KeyStakeHolders;
