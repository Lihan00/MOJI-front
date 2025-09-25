import ChatHeader from "../../components/Header/ChatHeader/ChatHeader";
import Navbar from "../../components/common/Navbar/Navbar";
import React, { useState, useEffect, useRef } from "react";
import ChatRoom from "./ChatRoom";
import LoginTest from "./../LoginTest/LoginTest";

import "./Chat.css";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Chat = () => {
  const [chatData, setChatData] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState("전체");
  const [chatRooms, setChatRooms] = useState([]);
  const user = useSelector(state=>state.user);

  const navigate = useNavigate();

  useEffect(() => {
    // API에서 데이터 가져오기
    fetch("/bungae/joined", {
      headers: {
        Authorization: `Bearer ${user.token}`
      }
    })
      .then((response) => response.json())
      .then((data) => {
        // API 응답에서 필요한 데이터로 상태 업데이트
        setChatData(data.data);
      })
      .catch((error) => console.error("데이터 가져오기 오류:", error));

    fetch("/chat/room-joined", {
      headers: {
        Authorization: `Bearer ${user.token}`
      }
    })
      .then((response) => response.json())
      .then((data) => {
        setChatRooms(data);
      })
      .catch((error) => console.error("채팅방 fetch 실패"));
  }, []);

  const findBungae = (bungaeId) => {
    return chatData.find(e => e.id === bungaeId);
  }

  const handleFilterClick = (filter) => {
    // 선택된 필터 업데이트
    setSelectedFilter(filter);

    switch (filter) {
      case "전체":
        break;
      case "진행 중":
        break;
      case "정산 미완료":
        break;
      case "진행 완료":
        break;
      default:
        break;
    }
  };

  return (
    <div className="chat">
      <LoginTest/>
      <ChatHeader></ChatHeader>
      <div className="chatFilter">
        <ul className="filterList">
          <li
            onClick={() => handleFilterClick("전체")}
            className={selectedFilter === "전체" ? "selected" : ""}
          >
            전체
          </li>
          <li
            onClick={() => handleFilterClick("진행 중")}
            className={selectedFilter === "진행 중" ? "selected" : ""}
          >
            진행 중
          </li>
          <li
            onClick={() => handleFilterClick("정산 미완료")}
            className={selectedFilter === "정산 미완료" ? "selected" : ""}
          >
            정산 미완료
          </li>
          <li
            onClick={() => handleFilterClick("진행 완료")}
            className={selectedFilter === "진행 완료" ? "selected" : ""}
          >
            진행 완료
          </li>
        </ul>
      </div>
      <div className="chatContainer">
        <ul className="chatList">
          {user.isLogin || <div>로그인이 필요합니다.</div>}
          {chatData && chatData.length > 0 && chatRooms.length > 0 && chatRooms.map((room, index) => {
            const bungae = findBungae(room.bungaeId);
            if(bungae === undefined) return <></>;
            return <li key={index} onClick={()=>navigate(`/chatpage/${room.chatRoomId}`)}>
              <ChatRoom
                room={room}
                title={bungae.title}
                recruitingMembers={bungae.recruitingMembers}
                currentMemberCount={bungae.currentMemberCount}
              />
            </li>
            })
          }
        </ul>
      </div>
      <Navbar />
    </div>
  );
};

export default Chat;
