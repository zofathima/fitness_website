import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="nav">
      <div className="logo">
        <Link to="/">
          <img src="./ripple.jpg" alt="Ripple logo" className="logo-img" />
        </Link>
      </div>

      <div className="links">
        <div className="nav-link-wrapper">
          <Link to="/nutrition">Nutrition</Link>
          <svg
            className="doodle-svg"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <path d="M52.3,8.7c15.2,1.2,32.2,6.3,38.5,19.2c5.8,11.8,1.2,27.5-4.2,38.9c-6.1,12.8-17.5,23.3-31.5,26.7C40,97.3,24.5,93,13.8,83.1c-10.4-9.6-11.8-25.2-7.8-38.3c4.1-13.4,17.4-24.9,30.8-28.5" />
          </svg>
        </div>

        <div className="nav-link-wrapper">
          <a href="#">Stats</a>
          <svg
            className="doodle-svg"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <path d="M48.5,7.2c18.2,0.8,36.5,8.5,41.2,26.5c3.2,12.5-2.5,26.2-10.8,36.2c-9.1,11-23.5,16.5-37.5,15.5C25.2,84.4,10.5,71.2,7.5,55.2c-2.8-15,5.2-31.8,18.5-39.5c9.5-5.5,21.2-7.2,32-6.5" />
          </svg>
        </div>

        <div className="nav-link-wrapper">
          <a href="#">Goals</a>
          <svg
            className="doodle-svg"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <path d="M50,7 C70,7 93,20 93,50 C93,80 70,93 50,93 C30,93 7,80 7,50 C7,20 30,7 50,7" />
          </svg>
        </div>

        <div className="nav-link-wrapper">
          <a href="#">Contact</a>
          <svg
            className="doodle-svg"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <path d="M50,7 C70,7 93,20 93,50 C93,80 70,93 50,93 C30,93 7,80 7,50 C7,20 30,7 50,7" />
          </svg>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
