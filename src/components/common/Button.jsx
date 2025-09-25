import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import "./Button.css";

const Button = ({ buttonText, to }) => {
  return (
    <Link to={to} className="button">
      {buttonText}
    </Link>
  );
};

Button.propTypes = {
  buttonText: PropTypes.string.isRequired,
  to: PropTypes.string.isRequired,
};

export default Button;
