import { useState } from "react";
import { useSelector } from "react-redux/es/exports";
import {useDispatch} from "react-redux";
import axios from "axios";
import {setUser} from "../../services/user";

const MyProfileEdit = (props) => {
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [grade, setGrade] = useState(user.grade);
  const [bio, setBio] = useState(user.self);
  const [currentPw, setCurrentPw] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");

  const modify = () => {
    if ( name === "" || email === "" || grade === null || bio === "" || currentPw === "") {
      alert('빈칸을 채워주세요.')
      return
    }
    axios.get(`/user/verify/user/${user.id}/passwordkey?password=${currentPw}`, { headers: { Authorization: `Bearer ${user.token}` } })
    .then(function (response) {
      if(response.data.data === true) {
        if(pw !== "" && pw2 !== "") {
          if(pw !== pw2) {
            alert('변경할 비밀번호가 다릅니다.')
            return
          }
          axios.put(`/user/update/${user.id}/passwordKey/${pw}`, {}, { headers: { Authorization: `Bearer ${user.token}` } })
          .then(function (response) {
          })
          .catch(function (error) {
            alert('비밀번호 변경에 실패했습니다.')
          })
        }
        axios
        .put(
          `/user/update/non-image/${user.id}?anonymity=${false}&bio=${bio}&department=${null}&email=${email}&grade=${grade}&instagram=${null}&nickname=${name}&number=${user.num}`, {},
          { headers: { Authorization: `Bearer ${user.token}` } }
        )
        .then(function (response) {
          if (response.status === 200) {
            dispatch(
              setUser(
                  user.token,
                  response.data.data.anonymity,
                  response.data.data.nickname,
                  response.data.data.id,
                  response.data.data.email,
                  response.data.data.bio,
                  response.data.data.grade,
                  response.data.data.number
              )
          );
            alert("수정이 완료되었습니다.");
            props.setPage(0);
            return;
          }
        })
        .catch(function (error) {
          alert("수정이 적용되지 않았습니다");
        });
      } else {
        alert('비밀번호가 틀립니다.')
      }
    }).catch(function (error) {

    })
    
  };

  return (
    <>
      <div className="myproBodyIntroTitle">내 정보 수정</div>
      <div className="myproBodyTop">
        <div className="myproBodyImgForm">
          <div className="myproBodyImgBox">
            <img
              className="myproBodyImg"
              src="/img/person2.png"
              alt="person2_icon"
            />
            <img className="camera" src="/img/camera.png" alt="camera_icon" />
          </div>
        </div>
        <div className="myproBodyDetail">
          <div>
            <div className="myproBodyEditNameTitle">
              이름
              <input
                className="myproBodyNameEdit"
                type="text"
                defaultValue={user.name}
                onChange={(e) => setName(e.target.value)}
              ></input>
            </div>
          </div>
          <div>
            <div className="myproBodyEditNameTitle">
              이메일
              <input
                className="myproBodyNameEdit"
                type="text"
                defaultValue={user.email}
                onChange={(e) => setEmail(e.target.value)}
              ></input>
            </div>
          </div>
          <div>
            <div className="myproBodyEditNameTitle">
              학년
              <input
                className="myprobodyGradeEdit"
                type="text"
                defaultValue={user.grade}
                onChange={(e) => setGrade(parseInt(e.target.value))}
              ></input>
            </div>
          </div>
        </div>
      </div>
      <div className="myproBodyAnonyForm">
        <div className="myproBodyAnony">익명</div>
        <input type="checkbox" id="toggle" hidden />
        <label for="toggle" class="toggleSwitch">
          <span class="toggleButton"></span>
        </label>
      </div>
      <div className="myproBodyIntroTitle" id="editBio">
        자기소개
        <div className="myproBodyIntroEditForm">
          <textarea
            rows="3"
            cols="20"
            defaultValue={user.self}
            className="myproBodyIntroEdit"
            onChange={(e) => setBio(e.target.value)}
          ></textarea>
        </div>
      </div>
      <div className="myproBodyIntroTitle">
        비밀번호 확인
        <div className="myproBodyNameEditForm">
          <input
            className="myproBodyNameEdit"
            type="password"
            placeholder="기존 비밀번호"
            onChange={(e) => setCurrentPw(e.target.value)}
          ></input>
        </div>
      </div>
      <div className="myproBodyIntroTitle">
        비밀번호 변경
        <div className="myproBodyNameEditForm">
          <input
            className="myproBodyNameEdit"
            type="password"
            placeholder="변경 비밀번호"
            onChange={(e) => setPw(e.target.value)}
          ></input>
        </div>
      </div>

      <div className="myproBodyIntroTitle">
        확인 비밀번호
        <div className="myproBodyNameEditForm">
          <input
            className="myproBodyNameEdit"
            type="password"
            placeholder="변경 비밀번호 확인"
            onChange={(e) => setPw2(e.target.value)}
          ></input>
        </div>
      </div>
      <div>
        <div className="myproBodyLogout" onClick={() => modify()}>
          수정하기
        </div>
        <div className="myproBodyLogout" onClick={() => props.setPage(0)}>
          취소
        </div>
      </div>
    </>
  );
};

export default MyProfileEdit;
