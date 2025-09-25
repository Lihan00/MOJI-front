import MainHeader from "../../components/Header/MainHeader/MainHeader";
import MainCategoryGrid from "../../components/CategoryGrid/MainCategoryGrid/MainCategoryGrid";
import "./Main.css";
import TestLastChanceMOJIList from "../../components/Banner/TestBannerForDetailModal/TestLastChanceMOJIList";
import Navbar from "../../components/common/Navbar/Navbar";
import JoinedMOJIBottomSheet from "../../components/Modal/JoinedMOJIBottomSheet/JoinedMOJIBottomSheet";
import LoginTest from "./../LoginTest/LoginTest";

const Main = () => {

    return (
        <div className="main">
            <LoginTest/>
            <MainHeader/>
            <Navbar/>
            <h4 className="main-h4">어떤 모지에 참여할까요?</h4>
            <MainCategoryGrid/>
            <TestLastChanceMOJIList/>
            <JoinedMOJIBottomSheet/>
        </div>
    );
};

export default Main;
