import React, {useCallback, useState} from "react";
import messageRenderSuggestion from "../lib/RenderSuggestion";
import AnnouncePage from "./AnnouncePage";
import LoginTest from "../../LoginTest/LoginTest";
import {Mention, MentionsInput} from "react-mentions";

const ChatPageFooter = ({currentMember, isConnected, message, setMessage, sendHandler}) => {

  const renderSuggestion = useCallback(messageRenderSuggestion, [currentMember]);
  const [isAnnounceOpen, setIsAnnounceOpen] = useState(false);

  const onKeyDown = (e) => {
    if(e.key === 'Enter' && isConnected) {
      e.preventDefault();
      sendHandler("TALK", message);
      console.log(message);
      setMessage('');
    }
  }

  const onClickAnnouncePage = (e) => {
    setIsAnnounceOpen(true);
  }

  const onAnnounceSubmit = (context) => {
    // TODO 제출
    sendHandler("NOTICE", context);
  }

  const onAnnounceCancel = () => {
    setIsAnnounceOpen(false);
  }

  return (
    <div className="chatPageFooter">
      {isAnnounceOpen && <AnnouncePage
        currentMember={currentMember}
        submit={onAnnounceSubmit}
        onCancel={onAnnounceCancel}/>}
      <LoginTest/>
      <img
        className="megaphone"
        src="/img/megaphone.png"
        alt="megaphone_icon"
        onClick={onClickAnnouncePage}
      />
      <div className="inputBar">
        <MentionsInput
          className="content"
          value={message}
          onKeyDown={onKeyDown}
          onChange={e=>setMessage(e.target.value)}
          allowSuggestionsAboveCursor
        >
          {/* TODO 백엔드에 regex 재구성*/}
          <Mention
            markup={'@[__display__](__id__)'}
            displayTransform={(id, display) => '@'+display}
            trigger="@"
            data={currentMember?.map(v=>({id: v.userId, display: v.username}))}
            appendSpaceOnAdd={true}
            renderSuggestion={renderSuggestion}
          />
        </MentionsInput>
        <img className="chatmenu" src="/img/chatmenu.png" alt="chatmenu_icon" />
      </div>
    </div>
  );
};

export default ChatPageFooter;