import {useNavigate} from "react-router-dom";
import {MessageArea} from "../MessageArea";
import React from "react";

const ChatPageContainer = ({loadLastMessages, messageArea, isFirst}) => {
  const navigate = useNavigate();

  const onClick = () => {
    navigate("/Chat");
  }

  return (
    <div className="chatPageContainer">
      <div className="chatGoBack" onClick={onClick}>
        <img src="/img/Logo.png" alt="logo"/>
      </div>
      <MessageArea loadLastMessages={loadLastMessages}
                   messageArea={messageArea}
                   isFirst={isFirst}/>
    </div>
  )
}

export default ChatPageContainer;