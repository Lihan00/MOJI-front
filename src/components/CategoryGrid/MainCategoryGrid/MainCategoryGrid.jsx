import "./MainCategoryGrid.css";
import { useNavigate } from "react-router-dom";

const MainCategoryGrid = () => {
    const navigate = useNavigate()

    const gridClick = ( id ) => {
        navigate(`/category/${id}`)
    }

    return (
        <div className="category-grid">
            <div className="mojiType" onClick={() => gridClick(1)}>
                <div className="imageContainer">
                    <img className="image" src={"img/food2.png"} alt="mojiType_icon"/>
                </div>
                <div className="mojiTitle">식사 모지</div>
            </div>
            <div className="mojiType" onClick={() => gridClick(2)}>
                <div className="imageContainer">
                    <img className="image" src={"img/fun.png"} alt="mojiType_icon"/>
                </div>
                <div className="mojiTitle">놀사람 모지</div>
            </div>
            <div className="mojiType" onClick={() => gridClick(3)}>
                <div className="imageContainer">
                    <img className="image" src={"img/game.png"} alt="mojiType_icon"/>
                </div>
                <div className="mojiTitle">게임팟 모지</div>
            </div>
            <div className="mojiType" onClick={() => gridClick(4)}>
                <div className="imageContainer">
                    <img className="image" src={"img/study.png"} alt="mojiType_icon"/>
                </div>
                <div className="mojiTitle">스터디 모지</div>
            </div>
            <div className="mojiType" onClick={() => gridClick(5)}>
                <div className="imageContainer">
                    <img className="image" src={"img/etc.png"} alt="mojiType_icon"/>
                </div>
                <div className="mojiTitle">기타 모지</div>
            </div>
            <div className="mojiType" onClick={() => gridClick(6)}>
                <div className="imageContainer">
                    <img className="image" src={"img/Logo.png"} alt="mojiType_icon"/>
                </div>
                <div className="mojiTitle">전체 보기</div>
            </div>
        </div>
    )
}

export default MainCategoryGrid;
