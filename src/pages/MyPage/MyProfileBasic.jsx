import { useSelector } from "react-redux/es/exports";
import { useDispatch } from "react-redux/es/exports";
import { delUser } from "../../services/user";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import axios from "axios";
import { useState } from "react";

const MyProfileBasic = ( props ) => {
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [createdCount, setCreatedCount] = useState(0)
  const [participatedCount, setParticipatedCount] = useState(0)

  useEffect(() => {
    axios.get(`/profile/users/${user.id}/created-moji-count`, { headers: { Authorization: `Bearer ${user.token}` } })
        .then((response) => {
          setCreatedCount(response.data.createdCount)
        })
        .catch((error) => console.log(error))

    axios.get(`/profile/users/${user.id}/participated-moji-count`, { headers: { Authorization: `Bearer ${user.token}` } })
        .then((response) => {
          setParticipatedCount(response.data.participatedCount)
        })
        .catch((error) => console.log(error))
}, []);

  const ClickOpen = () => {
    axios.get(`/bungae/created`, { headers: { Authorization: `Bearer ${user.token}` } })
        .then((response) => {
          console.log(response)
          props.setList(response.data.data)
          props.setPage(2)
        })
        .catch((error) => console.log(error))
  }

  const ClickJoin = () => {
    axios.get(`/profile/users/${user.id}/participated-mojis`, { headers: { Authorization: `Bearer ${user.token}` } })
        .then((response) => {
          console.log(response.data)
          props.setList(response.data)
          props.setPage(3)
        })
        .catch((error) => console.log(error))
  }

  return (
    <>
      <div className="myproBodyTop">
        <div className="myproBodyLogoutForm">
          <div
            className="myproBodyLogout"
            onClick={() => {
              dispatch(delUser());
              navigate("/");
            }}
          >
            로그아웃
          </div>
        </div>
        <div className="myproBodyImgForm">
          <img
            className="myproBodyImg"
            src="/img/person2.png"
            alt="person2_icon"
          />
        </div>
        <div className="myproBodyDetail">
          <div className="myproBodyName">{user.name}</div>
          <div className="myproBodyEmail">{user.email}</div>
          <div className="myprobodyGrade">{user.grade}</div>
        </div>
      </div>
      <div className="myproBodyAnonyForm">
        <div className="myproBodyAnony">익명</div>
        {user.anony && <input type="checkbox" id="toggle" hidden />}
        {!user.anony && <input type="checkbox" id="toggle" hidden />}
        <label for="toggle" class="toggleSwitch">
          <span class="toggleButton"></span>
        </label>
      </div>
      <div className="myproBodyIntroTitle" id="bio">
        자기소개
      </div>
      <div className="myproBodyIntro">{user.self}</div>
      <div className="myproBodyMojiForm">
        <div className="myproBodyMojiOpen" onClick={() => ClickOpen()}>
          <div className="myproBodyMoji">개최한 MOJI</div>
          <div className="myproBodyMoji">{createdCount}</div>
        </div>
        <div className="myproBodyMojiJoin" onClick={() => ClickJoin()}>
          <div className="myproBodyMoji">참여한 MOJI</div>
          <div className="myproBodyMoji">{participatedCount}</div>
        </div>
      </div>

      <div className="myproBodyMenuTitle">메뉴</div>
      <div>
        <div className="myproBodyMenuForm">
          <div className="myproBodyMenu">야간 모드</div>
          <div className="myproBodyMenu">푸시 알림</div>
          <div className="myproBodyMenu">문의 사항 & 건의 사항</div>
          <div className="myproBodyMenu">회원 탈퇴</div>
        </div>
      </div>
    </>
  );
};

export default MyProfileBasic;
