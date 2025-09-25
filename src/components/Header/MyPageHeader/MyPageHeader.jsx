import {Link} from "react-router-dom";
import "./MyPageHeader.css"
import { useNavigate } from "react-router-dom";

const MyPageHeader = ( props ) => {
    const navigate = useNavigate()

    return (
        <div className="myPageHeader">
            <div className="logoContainer">
                <div className="logo" onClick={() => navigate('/')}>MOJI</div>
            </div>
            <div className="headerRight">
                <div className="mypageeditbtn" onClick={() => props.setPage(1)}>수정</div>
                <Link className="searchIconContainer" to={"/Search"}>
                    <img className="searchIcon" src="/img/search.png" alt="search_icon"/>
                </Link>
            </div>
        </div>
    )
}

export default MyPageHeader;
