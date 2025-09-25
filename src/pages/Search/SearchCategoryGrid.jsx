//import "./MainCategoryGrid.css";
import { useState } from "react";

const SearchCategoryGrid = (props) => {

    const gridClick = ( id ) => {
        props.setCate(id);
    }

    return (
        <>
        <div className="category-grid">
            <div className={props.cate === 1 ? "filtermojiType" : "mojiType"} onClick={() => gridClick(1)}>
                <div className="imageContainer">
                    <img className="image" src={"img/food2.png"} alt="mojiType_icon"/>
                </div>
                <div className="mojiTitle">식사 모지</div>
            </div>
            <div className={props.cate === 2 ? "filtermojiType" : "mojiType"} onClick={() => gridClick(2)}>
                <div className="imageContainer">
                    <img className="image" src={"img/fun.png"} alt="mojiType_icon"/>
                </div>
                <div className="mojiTitle">놀사람 모지</div>
            </div>
            <div className={props.cate === 3 ? "filtermojiType" : "mojiType"} onClick={() => gridClick(3)}>
                <div className="imageContainer">
                    <img className="image" src={"img/game.png"} alt="mojiType_icon"/>
                </div>
                <div className="mojiTitle">게임팟 모지</div>
            </div>
        </div>
        <div className="category-grid">
            <div className={props.cate === 4 ? "filtermojiType" : "mojiType"} onClick={() => gridClick(4)}>
                <div className="imageContainer">
                    <img className="image" src={"img/study.png"} alt="mojiType_icon"/>
                </div>
                <div className="mojiTitle">스터디 모지</div>
            </div>
            <div className={props.cate === 5 ? "filtermojiType" : "mojiType"} onClick={() => gridClick(5)}>
                <div className="imageContainer">
                    <img className="image" src={"img/etc.png"} alt="mojiType_icon"/>
                </div>
                <div className="mojiTitle">기타 모지</div>
            </div>
            <div className={props.cate === 6 ? "filtermojiType" : "mojiType"} onClick={() => gridClick(6)}>
                <div className="imageContainer">
                    <img className="image" src={"img/Logo.png"} alt="mojiType_icon"/>
                </div>
                <div className="mojiTitle">전체 보기</div>
            </div>
        </div>
        </>
    )
}

export default SearchCategoryGrid;
