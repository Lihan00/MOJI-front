import { useSelector } from "react-redux";
import "./ChatRoom.css";
import { useEffect } from "react";
import axios from "axios";

const ChatRoom = ({ title, recruitingMembers, currentMemberCount, room }) => {
  const chat = useSelector(state => state.chat);
  const user = useSelector(state => state.user);

  useEffect(() => {
    console.log(room.chatRoomId);
    axios.get(`/chat/room/${room.chatRoomId}/messages?num=1`,{
      headers:{Authorization: `Bearer ${user.token}`}
    }).then(res=> {
      console.log(res.data[0])
    })
  })

  const getContent = () =>{
    if (chat.rooms[room.chatRoomId] && chat.rooms[room.chatRoomId][chat.rooms[room.chatRoomId].length - 1]) {
      const message = chat.rooms[room.chatRoomId][chat.rooms[room.chatRoomId].length-1].message;
      const sender = chat.rooms[room.chatRoomId][chat.rooms[room.chatRoomId].length-1].sender;
      if(message) return `${sender.trim() == '' ? 'sender' : sender} : ${message}`;
    }
    return `"${room.users[0].username}"님이 번개와 함께 등장했습니다!`;
  }

  return (
    <div className="chatRoom">
      <img className="foodIcon" src="/img/food.png" alt="food_icon" />
      <div className="chatText">
        <h1>{title}</h1>
          <div className="content-container">
            <h2 className="content">
              {getContent()}
            </h2>
            <h2>
                ({currentMemberCount}/
                {recruitingMembers})
            </h2>
          </div>
      </div>
      <div className="chatStatus">
        <div className="notificationTime">오전 1:25</div>
        <div className="notificationCount">N</div>
      </div>
    </div>
  );
};

export default ChatRoom;
