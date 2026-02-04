import Lottie from "lottie-react";
import logoAnimation from "../assets/logo.json";
import "./Header.css";

function Header() {
  return (
    <header className="header container-fluid">
      <div className="row w-100">
        <div className="col-12 d-flex justify-content-center">
          <a href="/" className="lottie-link">
            <Lottie
              animationData={logoAnimation}
              loop
              className="lottie-logo"
            />
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;
