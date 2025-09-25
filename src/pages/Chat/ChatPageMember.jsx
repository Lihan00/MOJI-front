import "./ChatPageMember.css"

/**
 * @description 채팅방 Drawer의 멤버 표시 컴포넌트입니다.
 *
 * @param {[]} members
 * @returns {JSX.Element}
 * @constructor
 */
const ChatPageMember = ({ members }) => {
  return (
    <div className="chat-page-member">
      <div className="moji-title">
        모지 참여자
      </div>
      <div className="members-container">
        {
          members.map((member, index) => (
            <div className="member" key={index}>
              <div className="profile"/>
              <div className="username">
                {member.username}
              </div>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default ChatPageMember;