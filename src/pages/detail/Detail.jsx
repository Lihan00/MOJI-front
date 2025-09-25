import React, { useState, useEffect } from "react";
import "./Detail.css";
import Button from "../../components/common/Button";
import LoginTest from "./../LoginTest/LoginTest";

const Detail = () => {
  const [data, setData] = useState(null);
  const [userName, setUserName] = useState("홍윤기");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/bungae/card-small");
        const result = await response.json();
        setData(result.data);
      } catch (error) {
        console.error("Error", error);
      }
    };

    fetchData();
  }, []);

  const formatDateTime = (dateTimeString) => {
    const options = {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    };
    return new Date(dateTimeString).toLocaleString(undefined, options);
  };
  return (
    <div className="Detail">
      <LoginTest/>
      <img className="bungaeImage" src={"img/bungae.png"} alt="mojiType_icon" />
      <h1>같이 밥먹을 사람?</h1>
      {data && ( // 데이터가 있을 때만 표시
        <div className="detailContainer">
          <div className="masterProfile">
            <img
              className="personImage"
              src={"img/person2.png"}
              alt="person_pic"
            />
            <h2>{data[0].masterUser}</h2>
          </div>
          <div className="detail">
            <h3>카테고리: {data[0].category.name}</h3>
            <h3>주소: {data[0].place}</h3>
            <h3>
              모집인원: {data[0].currentMemberCount}/{data[0].recruitingMembers}
            </h3>
            <h3>마감기한: {formatDateTime(data[0].deadline)}</h3>
          </div>
          <Button buttonText="돌아가기" to="/" />
        </div>
      )}
    </div>
  );
};

export default Detail;
