const ADD_ROOM = "chat/ADD_ROOM";
const DEL_ROOM = "chat/DEL_ROOM";
const APPEND_ROOM_MESSAGES = "chat/APPEND_ROOM_MESSAGES";
const INSERT_ROOM_MESSAGES = "chat/INSERT_ROOM_MESSAGES";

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

export const addRoom = (roomId) => ({
  type: ADD_ROOM,
  roomId
})

export const delRoom = (roomId) => ({
  type: DEL_ROOM,
  roomId
})

/**
 * 
 * @param {number} roomId 방 아이디
 * @param {ChatMessage[]} messages 
 * @returns 
 */
export const appendRoomMessages = (roomId, messages) => ({
  type: APPEND_ROOM_MESSAGES,
  roomId,
  messages  
})

/**
 * 
 * @param {number} roomId 방 아이디
 * @param {ChatMessage[]} messages 
 * @returns 
 */
export const insertRoomMessages = (roomId, messages) => ({
  type: INSERT_ROOM_MESSAGES,
  roomId,
  messages
})

/**
 * @type {{rooms: Rooms}} 
 */
const initialState = {
  rooms: {}
}

export default function chat(state = initialState, action) {
  const nextState = {...state};

  switch(action.type) {
    case ADD_ROOM:
      nextState.rooms[action.roomId] = [];
      return nextState;
    case DEL_ROOM:
      delete nextState.rooms[action.roomId];
      return nextState
    case APPEND_ROOM_MESSAGES:
      const combinedMessages = [...(nextState.rooms[action.roomId] || []), ...action.messages];
      // idx 기준으로 중복을 제거합니다.
      const uniqueMessages = Array.from(new Set(combinedMessages.map(msg => msg.idx)))
        .map(idx => {
          return combinedMessages.find(msg => msg.idx === idx);
        });
      // idx를 기준으로 메시지를 오름차순 정렬합니다.
      uniqueMessages.sort((a, b) => a.idx - b.idx);
      // 정렬된 메시지를 nextState.rooms에 저장합니다.
      nextState.rooms[action.roomId] = uniqueMessages;
      return nextState
    case INSERT_ROOM_MESSAGES:
      nextState.rooms[action.roomId] = [...action.messages, ...nextState.rooms[action.roomId]];
      return nextState;
    default:
      return state;
  }
}