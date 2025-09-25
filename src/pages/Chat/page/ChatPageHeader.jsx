import React, {useEffect, useRef, useState} from "react";
import ChatPageDrawer from "../ChatPageDrawer";
import ChatPageMember from "../ChatPageMember";
import {formattedDateTimeString} from "../../../utils/functions";

/**
 * @description 채팅창 헤더 부분 컴포넌트입니다.
 *
 * @param {string} title
 * @param {number} recruitingMembers
 * @param {any[]} currentMember
 * @param {any} deadline
 * @returns {Element}
 * @constructor
 */
const ChatPageHeader = ({ title, recruitingMembers, currentMember, deadline }) => {
  const [time, setTime] = useState('');
  const timerRef = useRef(()=>{});

  const getDiff = () => {
    setTime(formattedDateTimeString(new Date(deadline)));
  }


  useEffect(() => {
    timerRef.current = setInterval(getDiff, 1000);
    return () => {
      clearInterval(timerRef.current);
    }
  }, [deadline]);

  return (
    <div className="chatRoomHeader">
      <div className="profileIcon">
        <img src="/img/food.png" alt="food_icon" />
      </div>
      <div className="chatRoomProfile">
        <div className="chatRoomTitle">
          <h1>{title}</h1>
          <div>{`${currentMember.length}/${recruitingMembers}`}</div>
        </div>
        <div className="chatRoomDeadline">
          <h3>{time}</h3>
        </div>
      </div>
      <ChatPageDrawer>
        <ChatPageMember members={currentMember}/>
      </ChatPageDrawer>
    </div>
  );
};

export default ChatPageHeader;