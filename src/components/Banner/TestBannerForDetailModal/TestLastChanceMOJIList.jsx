import { useEffect, useState } from "react";
import axios from "axios";
import TestLastChanceMOJI from "./TestLastChanceMOJI";
import "./TestLastChanceMOJIList.css";
import { useSelector } from "react-redux/es/exports";

const TestLastChanceMOJIList = () => {
    const user = useSelector((state) => state.user)
    const [data, setData] = useState([]);

    useEffect(() => {
        axios.get(`bungae/card-small-limit`, { headers: { Authorization: `Bearer ${user.token}` } })
            .then((response) => {
                console.log(response)
                setData(response.data.data);
            })
            .catch((error) => console.log(error))
    }, []);

    return (
        <div className="LastChanceBannerList">
            <div className="BannerTitleContainer">
                <div className="BannerTitle">곧 마감하는 모지</div>
                <img className="StopwatchMOJI" src={"img/stopwatch_MOJI.png"} alt="stopwatch_icon" />
            </div>
            <div className="BannerHorizontalContainer">
                {data && data.map(e =>
                        <TestLastChanceMOJI key={e.id} title={e.title} place={e.place} memberLimitLeft={e.recruitingMembers - e.currentMemberCount} deadline={e.deadline} masterUser={e.masterUser}/>
                    )
                }
            </div>
        </div>
    );
}

export default TestLastChanceMOJIList;
