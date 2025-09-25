import React, {useState, useEffect, useRef, useCallback} from "react";
import "../ChatPage.css";
import {useNavigate, useParams} from "react-router-dom";
import axios from "axios";
import { CompatClient, Stomp } from "@stomp/stompjs";
import SockJS from "sockjs-client";
import { useDispatch, useSelector } from "react-redux";
import { addRoom, appendRoomMessages, insertRoomMessages } from "../../../services/chat";
import ChatPageHeader from "./ChatPageHeader";
import ChatPageContainer from "./ChatPageContainer";
import ChatPageFooter from "./ChatPageFooter";

/**
 * @typedef {Object} ChatMessage
 * @property {string} id - 고유 아이디
 * @property {number} idx - 채팅 고유 아이디
 * @property {string} message - 메시지 내용
 * @property {string} messageType - 메시지 타입
 * @property {number} senderId - 송수신자 아이디
 * @property {string} sender - 송수신자 닉네임
 * @property {number} chatRoomId - 채팅방 아이디
 * @property {string} sendAt - 채팅 send된 시간 ISO형식
 */

/**
 * @typedef {Object.<string, ChatMessage[]>} Rooms
 */

/**
 * ChatPage Component
 * @returns
 */
const ChatPage = () => {
  const [title, setTitle] = useState("");
  const [recruitingMembers, setRecruitingMembers] = useState(0);
  const [currentMember, setCurrentMember] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [deadline, setDeadline] = useState(null);
  const [firstLoad, setFirstLoad] = useState(true);
  const [isFirst, setIsFirst] = useState(false);

  const [message, setMessage] = useState('');
  const bungaeId = useRef(null);
  const user = useSelector(state => state.user);
  /**
   * @type {{rooms: Rooms}}
   */
  const chat = useSelector(state => state.chat);
  const dispatch = useDispatch();

  // web socket client
  /**
   * @type {React.RefObject<CompatClient>}
   */
  const client = useRef();
  const messageArea = useRef(null);

  const roomId = useParams().roomId;

  /**
   * 소켓 연결과 subscribe를 수행한다.
   */
  const initSocket = () => {
    client.current = Stomp.over(() => {
      const sock = new SockJS("/ws/chat");
      return sock;
    })
    client.current.connect({},()=>{});
    client.current.onConnect = () => {
      console.log("STOMP connected!");
      client.current.subscribe(
        `/topic/chat/room/${roomId}`,
        (message) => {
          // messages
          // TODO: 메시지 redux 해시맵으로 만들어서 채팅 저장하기, 토큰값 로그인으로 받기
          const context = JSON.parse(message.body);
          dispatch(appendRoomMessages(roomId, [context]));
        }
      )
      setIsConnected(true);
      enterHandler();
      return () => client.current.unsubscribe();
    }
  }

  /**
   * 소켓에 메시지 보내기
   */
  const sendHandler = (type, message) => {
		const context = {
			messageType: type,
			chatRoomId: roomId,
			senderId: user.id,
			sender: user.name,
			message,
		};
		const data = JSON.stringify(context);
		client.current.send(
			`/app/chat/message`,
			{
				/** Header */
			},
			data
		);
    setMessage('');
	};

  const enterHandler = () => {
    const context = {
			messageType: "ENTER",
			chatRoomId: roomId,
			senderId: user.id,
			sender: user.name,
			message: '',
		};
    const data = JSON.stringify(context);
    client.current.send(
			`/app/chat/message`,
			{
				/** Header */
			},
			data
		);
  }

  /**
   * 예전 메시지 최대 n개 가져오기
   */
  const loadLastMessages = () => {
    if(chat.rooms[roomId].length === 0) {
      setIsFirst(true);
      return;
    }
    setIsFirst(false);
    const idx = chat.rooms[roomId][0].idx;
		axios.get(`/chat/room/${roomId}/messages?idx=${idx}`,
		{
			headers: {
				Authorization: `Bearer ${user.token}`
			}
		}
		).then((res) => {
      dispatch(insertRoomMessages(roomId, res.data));
      if(res.data.length === 0) setIsFirst(true);
		});
	};

  /**
   * 최근 메시지 가져오기
   */
  const loadRecentMessages = () => {
		axios.get(`/chat/room/${roomId}/messages`,
		{
			headers: {
				Authorization: `Bearer ${user.token}`
			}
		}
		).then((res) => {
      dispatch(appendRoomMessages(roomId, res.data));
		});
	};

  useEffect(() => {
    const offset =
      messageArea.current.scrollHeight -
      messageArea.current.scrollTop -
      messageArea.current.offsetHeight;
    if(offset < 400) {
      scrollDown();
    }
    if(firstLoad && chat.rooms[roomId]?.length > 0) {
      scrollDown();
      setFirstLoad(false);
    }
  }, [chat]);

  const scrollDown = () => {
    if(messageArea.current != null) {
      const scrollHeight = messageArea.current.scrollHeight;
      messageArea.current.scrollTo({
        top: scrollHeight
      });
    }
  }

  /**
   * useEffect이후 초기 설정
   */
  const init = async () => {
    // 방 정보 가져오기
    await axios.get(`/chat/room/${roomId}`, {
      headers: {
        Authorization: `Bearer ${user.token}`
      }
    }).then((res) => {
      setTitle(res.data.roomName);
      setCurrentMember(res.data.users); // TODO: 총 멤버 카운트
      bungaeId.current = res.data.bungaeId;
    }).catch(reason=>console.error("Init:",reason));

    // 모지(번개) 정보 가져오기
    if(bungaeId.current !== null)
    await axios.get(`/bungae/${bungaeId.current}`)
      .then((res) => {
        setRecruitingMembers(res.data.data.recruitingMembers);
        setDeadline((res.data.data.deadline));
      }).catch(reason=>console.error("Init:",reason));

    // 채팅방 기록이 없다면 저장소 생성
    if(chat.rooms[roomId] === undefined) {
      dispatch(addRoom(roomId));
    }

    loadRecentMessages();
  }

  useEffect(() => {
    if(roomId && !isNaN(roomId)) {
      init();
      initSocket();
    } else {
      alert("유요하지 않은 roomId")
    }
    return () => {
        client.current.disconnect(() => {
            console.log("Disconnect client")
        }, {});
    }
  }, []);

  return (
    <div className="chatPage">
      <ChatPageHeader
        title={title}
        recruitingMembers={recruitingMembers}
        currentMember={currentMember}
        deadline={deadline}
      />
      <ChatPageContainer isFirst={isFirst}
                         loadLastMessages={loadLastMessages}
                         messageArea={messageArea}/>
      <ChatPageFooter currentMember={currentMember}
                      isConnected={isConnected}
                      message={message}
                      setMessage={setMessage}
                      sendHandler={sendHandler} />
    </div>
  );
};

export default ChatPage;
