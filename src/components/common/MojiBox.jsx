import React from "react";
import "./MojiBox.css";
const MojiBox = () => {
  return (
    <div className="mojiBox">
      <div className="mojiBoxContents">
        <img className="mojiImage" src="img/food.png" alt="" />
        <h5>식사 모지</h5>
      </div>
    </div>
  );
};

export default MojiBox;
