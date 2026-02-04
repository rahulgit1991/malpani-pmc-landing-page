import Lottie from "lottie-react";
//import aboutAnimation from "../assets/about-us-lottie.json";
import "./Aboutus.css";

function AboutUs() {
  return (
    <section className="about-us-section ">
      <div className="container">
        <div className="row justify-content-center text-center">
          
          {/* Lottie Animation */}
          {/* <div className="col-12 mb-4">
            <Lottie
              animationData={aboutAnimation}
              loop
              className="about-lottie"
            />
          </div> */}

          {/* Title */}
          <div className="col-12">
            
            <div class="banner-text1">
		  		<h3 class="banner-title">ABOUT US</h3>	
		  			
		  	</div>
          </div>

          {/* Description */}
          <div className="col-12 about-us-text-outer">
            <p class="project-text-single">
            We deliver end-to-end Project Management Consultancy (PMC) that transforms vision into reality with precision, accountability, 
            and excellence. Our strength lies in seamlessly integrating design intent with execution, ensuring every project is delivered to 
            the highest standards of quality, safety, cost control, and timelines.</p>
            
            <p class="project-text-single">Backed by a well-established and experienced in-house team, we are fully equipped to execute and manage 
            multiple projects across diverse portfolios simultaneously, without compromising performance or attention to detail.</p>
            
            <p class="project-text-single">What sets us apart is that we bring first-hand developer experience to our PMC role. 
            Having successfully planned and executed our own residential, commercial, business park, 
            and industrial developments, we understand projects not just as consultants-but as owners and executors. 
            This enables us to identify critical focus areas early, optimize decision-making, and drive execution with practical, 
            outcome-oriented clarity.</p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default AboutUs;
