import React from "react";
import "./MojiCard.css";
import Button from "./Button";

const MojiCard = () => (
  <div className="mojiCard">
    <div className="mojiCardTitle">중국집 같이 드실 분 모집</div>
    <div className="mojiCardLocation">
      <img className="markImage" src="img/mark.png" alt="" />
      {/* */}
      위치: 밑에 어딘가
    </div>
    <section>
      <div className="statusSection">
        <div className="mojiCardOwner">번개장: 홍윤기</div>
        <div className="mojiCardDeadline">마감까지: 0분 59초</div>
        <div className="mojiCardCount">인원 3/5</div>
      </div>
      <div className="buttonSection">
        <Button buttonText={"참여하기"} buttonTextIcon={">"}></Button>
      </div>
    </section>
  </div>
);

export default MojiCard;
