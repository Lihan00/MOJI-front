import {Link} from "react-router-dom";
import "./MainHeader.css"
import { useNavigate } from "react-router-dom";

const MainHeader = () => {
    const navigate = useNavigate()

    return (
        <div className="mainHeader">
            <div className="logoContainer">
                <div className="logo" onClick={() => navigate('/')}>MOJI</div>
            </div>
            <div className="headerRight">
                <div className="maincreate" onClick={() => navigate('/create')}>+</div>
                <Link className="searchIconContainer" to={"/Search"}>
                    <img className="searchIcon" src="/img/search.png" alt="search_icon"/>
                </Link>
            </div>
        </div>
    )
}

export default MainHeader;
