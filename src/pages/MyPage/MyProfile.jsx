import "./MyProfile.css";
import MyProfileBasic from "./MyProfileBasic";
import MyProfileEdit from "./MyProfileEdit";
import { useState } from "react";
import { useSelector } from "react-redux/es/exports";
import { useNavigate } from "react-router-dom";
import MyPageHeader from "./../../components/Header/MyPageHeader/MyPageHeader";
import LoginTest from "./../LoginTest/LoginTest";
import Navbar from "../../components/common/Navbar/Navbar";
import ListBoard from "../List/ListBoard";
import UserJoinedMOJIListBoard from "../../components/Modal/JoinedMOJIBottomSheet/UserJoinedMOJI/UserJoinedMOJIListBoard";

const MyProfile = () => {
  const user = useSelector((state) => state.user);
  const navigate = useNavigate();
  const [page, setPage] = useState(0);
  const [list, setList] = useState([]);

  const pageSet = () => {
    if (page === 0) {
      setPage(1);
    } else {
      setPage(0);
    }
  };

  return (
    <>
      <LoginTest />
      <MyPageHeader setPage={setPage} />
      <div className="myproBody">
        {!user.isLogin && (
          <>
            <div>로그인을 해주세요</div>
            <div onClick={() => navigate("/signin")}>로그인 페이지로 이동</div>
          </>
        )}
        {user.isLogin && page === 0 && <MyProfileBasic setList={setList} setPage={setPage} />}
        {user.isLogin && page === 1 && <MyProfileEdit setPage={setPage} />}
        {user.isLogin && page === 2 && (
          <div className="list">
            <div className="listheader">
              <div className="listtitle">개최한 모지</div>
            </div>
            <div className="mojilist">
              {list && list.map( (x, id) =>
                <UserJoinedMOJIListBoard x={x} idx={id} key={id}/>
              )}
            </div>
          </div>
        )}
        {user.isLogin && page === 3 && (
          <div className="list">
            <div className="listheader">
              <div className="listtitle">참여한 모지</div>
            </div>
            <div className="mojilist">
              {list && list.map( (x, id) =>
                <UserJoinedMOJIListBoard x={x} idx={id} key={id}/>
              )}
            </div>
          </div>
        )}
      </div>
      
      <Navbar/>
    </>
  );
};

export default MyProfile;
