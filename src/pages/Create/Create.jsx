import React, { useState } from "react";
import "./Create.css";
import MainHeader from "../../components/Header/MainHeader/MainHeader";
import Navbar from "../../components/common/Navbar/Navbar";
import axios from "axios";
import LoginTest from "./../LoginTest/LoginTest";
import DaumPostcode from "react-daum-postcode";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux/es/exports";

const CreateButton = ({ buttonText, to, onClick }) => {
  return (
    <Link to={to} className="button" onClick={onClick}>
      {buttonText}
    </Link>
  );
};

const Create = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [place, setPlace] = useState("");
  const [recruitingMembers, setRecruitingMembers] = useState("1");
  const [category, setCategory] = useState("1");
  const [selectedTime, setSelectedTime] = useState("");
  const [deadline, setDeadline] = useState("");

  const user = useSelector((state) => state.user);

  const createButtonData = {
    title: title,
    content: content,
    place: place,
    recruitingMembers: recruitingMembers,
    deadline: deadline,
    category: category,
  };

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
  };

  const handleContentChange = (e) => {
    setContent(e.target.value);
  };

  const handleRecruitingMembersChange = (e) => {
    setRecruitingMembers(e.target.value);
  };

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
  };

  const handleTimeChange = (event) => {
    // 사용자가 선택한 값을 그대로 상태에 업데이트
    setSelectedTime(event.target.value);
  };

  const handleClick = () => {
    createButtonData.deadline = formatDeadline();
    axios
      .post("/bungae", createButtonData, {
        headers: { Authorization: `Bearer ${user.token}` },
      })
      .then((response) => {
        console.log("응답:", response.data);
      })
      .catch((error) => {
        console.error("에러 발생:", error);
      });
  };

  const formatDeadline = () => {
    // 현재 날짜를 가져옴
    const currentDate = new Date();
    // 선택된 시간을 받아와서 시간 부분만 갱신
    const selectedTimeParts = selectedTime.split(":");
    currentDate.setHours(+selectedTimeParts[0] + 9);
    currentDate.setMinutes(+selectedTimeParts[1]);

    // 선택된 날짜와 시간을 ISO 형태로 변환
    const formattedDeadline = currentDate.toISOString();

    return formattedDeadline;
  };

  const postCodeStyle = {
    display: "block",
    width: "120%",
    height: "200px",
    padding: "7px",
    border: "1px solid black",
  };
  const [isPostcodeModalOpen, setPostcodeModalOpen] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState("");

  const onCreate = () => {
    formatDeadline();
    handleClick();
  };
  const handlePostcodeClick = () => {
    setPostcodeModalOpen(true);
  };

  const handlePostcodeComplete = (data) => {
    setSelectedAddress(data.address);
    setPlace(data.address);
    setPostcodeModalOpen(false);
  };

  return (
    <>
      <LoginTest />
      <MainHeader></MainHeader>
      <div className="createContainer">
        <div className="createCategory">
          <h1>카테고리를 정해주세요.</h1>
          <select
            className="createInput"
            value={category} // 변경된 부분: 선택된 값 연결
            onChange={handleCategoryChange} // 변경된 부분: 변경 이벤트 핸들러
          >
            <option value="1">식사</option>
            <option value="2">놀 사람</option>
            <option value="3">게임팟</option>
            <option value="4">스터디</option>
            <option value="5">기타</option>
          </select>
        </div>
        <div className="createPlace" onClick={handlePostcodeClick}>
          <h1>어디서 모일 건가요?</h1>
          <div className="createInput">
            {place ? place : selectedAddress || "주소를 찾아 주세요."}
            {isPostcodeModalOpen && (
              <DaumPostcode
                onComplete={handlePostcodeComplete}
                autoClose={false}
                style={postCodeStyle}
              />
            )}
          </div>
        </div>
        <div className="createTitle">
          <h1>모임의 제목을 적어 주세요!</h1>
          <input
            type="text"
            className="createInput"
            placeholder="제목을 적어 주세요."
            value={title}
            onChange={handleTitleChange}
          />
        </div>
        <div className="createContent">
          <h1>모임의 소개를 입력해 주세요!</h1>
          <input
            type="text"
            className="createInput"
            placeholder="소개를 적어 주세요."
            value={content}
            onChange={handleContentChange}
          />
        </div>
        <div className="createCount">
          <h1>인원은 얼마나 모을까요?</h1>
          <select
            className="createInput"
            value={recruitingMembers} // 변경된 부분: 선택된 값 연결
            onChange={handleRecruitingMembersChange} // 변경된 부분: 변경 이벤트 핸들러
          >
            {/* 옵션 값은 1부터 10까지입니다. */}
            {[...Array(10).keys()].map((num) => (
              <option key={num + 1} value={(num + 1).toString()}>
                {num + 1}
              </option>
            ))}
          </select>
        </div>
        <div className="createDeadline">
          <h1>모지의 마감 시간을 알려 주세요!</h1>
          <input
            type="time"
            className="deadLine"
            onChange={handleTimeChange}
            value={selectedTime}
          />
        </div>

        <CreateButton buttonText="생성하기" to="/" onClick={onCreate} />
      </div>
      <Navbar></Navbar>
    </>
  );
};

export default Create;
