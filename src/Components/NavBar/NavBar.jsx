import React from "react";
import "./NavBar.css";
import fire from "../../assets/fire.png";
import star from "../../assets/glowing-star.png";
import party from "../../assets/partying-face.png";

const NavBar = () => {
  return (
    <>
      <nav className="nav-bar">
        <h1>MovieManiac</h1>

        <div className="navbar_links">
          <a href="#popular">
            Popular
            <img src={fire} alt="fire_emoji" className="navbar_emoji" />
          </a>

          <a href="#top_rated">
            Top Rated
            <img src={star} alt="star_emoji" className="navbar_emoji" />
          </a>

          <a href="#upcoming">
            Upcoming
            <img src={party} alt="party_emoji" className="navbar_emoji" />
          </a>
        </div>
      </nav>
    </>
  );
};

export default NavBar;
