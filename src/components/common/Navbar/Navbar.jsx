import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = (props) => {
  return (
    <div className="navBar">
      <div className="navbar-container">
        <Link className="nav-icon-container" to={"/Board"}>
          <img
            className="nav-icon"
            src="img/board.png"
            alt="nav_icon_board"
            width={40}
            height={40}
          />
        </Link>
        <Link className="nav-icon-container" to={"/Search"}>
          <img
            className="nav-icon"
            src="img/search2.png"
            alt="nav_icon_board"
            width={28}
            height={28}
          />
        </Link>
        <Link className="nav-icon-container" to={"/Main"}>
          <img
            className="nav-icon"
            src="img/bungae.png"
            alt="nav_icon_board"
            width={35}
            height={35}
          />
        </Link>
        <Link className="nav-icon-container" to={"/Chat"}>
          <img
            className="nav-icon"
            src="img/chat.png"
            alt="nav_icon_board"
            width={28}
            height={28}
          />
        </Link>
        <Link className="nav-icon-container" to={"/MyProfile"}>
          <img
            className="nav-icon"
            src="img/profile.png"
            alt="nav_icon_board"
            width={28}
            height={28}
          />
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
