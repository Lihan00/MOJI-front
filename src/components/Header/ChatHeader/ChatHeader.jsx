import { Link } from "react-router-dom";
import "./ChatHeader.css";

const ChatHeader = () => {
  return (
    <div className="chatHeader">
      <div className="logoContainer">
        <div className="logo">채팅방</div>
        <img className="chatIcon" src="/img/chatWhite.png" alt="chat_icon" />
      </div>
      <div className="headerRight">
        <Link className="searchIconContainer" to={"/Search"}>
          <img className="searchIcon" src="/img/search.png" alt="search_icon" />
        </Link>
      </div>
    </div>
  );
};

export default ChatHeader;
