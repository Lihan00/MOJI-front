import { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import './MessageArea.css';
import {MentionProcess} from "./lib/ChatPreprocess";

const ChatMessage = ({props, simple}) => {
  const username = props.sender;
  const message_type = props.messageType;
  const message = props.message;
  const user = useSelector(state => state.user);
  const mychat = user.name === props.sender;

  useEffect(() => {
    console.log(simple);
  }, []);
  if(message_type === "TALK") {
    return (
      <div className={`message ${mychat ? "mymessage" :""}`}
          style={simple?{marginTop: "4px", marginBottom: "4px"} : {}}>
        { mychat ||
          <div className="profile" style={simple ? {backgroundImage: "none"}:{}}>
          </div>
        }
        <div>
          {
            mychat || simple ||
            <div className="message-username">
              {username}
            </div>
          }
          <div className={`message-content ${mychat ? "mychat" : ''}`}>
            <MentionProcess message={message}/>
          </div>
        </div>
      </div>
    )
  } else if(message_type === "ENTER") {
    return(
      <div className={`enter-message`}
          style={simple?{marginTop: "4px", marginBottom: "4px"} : {}}>
        <div>
          <div className={`enter-message-content ${mychat ? "mychat" : ''}`}>
            <MentionProcess message={message}/>
          </div>
        </div>
      </div>
    )
  } else if(message_type === "NOTICE") {
    const {title, content} = JSON.parse(message);
    return(
      <div className={`notice-message`}
           style={simple?{marginTop: "4px", marginBottom: "4px"} : {}}>
        <div>
          <h3>{title}</h3>
          <h4>"{username}"님이 공지사항을 등록했습니다.</h4>
          <div className={`notice-message-content`}>
            <MentionProcess message={content}/>
          </div>
        </div>
      </div>
    )
  }
  
}

/**
 *
 * @param loadLastestMessages
 * @param isFirst
 * @param {React.MutableRefObject<HTMLDivElement>} messageArea
 * @returns {JSX.Element}
 * @constructor
 */
export const MessageArea = ({loadLastMessages, isFirst: isFirst, messageArea}) => {
  /**
   * @type {React.MutableRefObject<HTMLDivElement>} messageArea
   */

  const roomId = useParams().roomId;
  const chat = useSelector(state=>state.chat);

  return (
  <div ref={messageArea}>
    <div className="oldMessage" onClick={loadLastMessages}>
      <div className="oldMessageBtn">
        {isFirst ? "메시지의 첫 부분입니다!" : "이전 메시지 불러오기"}
      </div>
    </div>
    {chat.rooms[roomId] && chat.rooms[roomId].length>0 &&
      chat.rooms[roomId].map((message, index)=> (
      <ChatMessage simple={
        index > 0 && chat.rooms[roomId][index-1].senderId === message.senderId
      } props={message} key={index}/>
    ))}
  </div>);
}