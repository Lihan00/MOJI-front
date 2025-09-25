import { useEffect, useState } from "react";
import axios from "axios";
import LastChanceMOJI from "./LastChanceMOJI";
import "./LastChanceMOJIList.css";

const LastChanceMOJIList = () => {

    const [data, setData] = useState([]);

    useEffect(() => {
        axios.get(`/bungae/card-small-limit`)
            .then((response) => {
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
                        <LastChanceMOJI key={e.id} title={e.title} place={e.place} memberLimitLeft={e.recruitingMembers - e.currentMemberCount} deadline={e.deadline} masterUser={e.masterUser}/>
                    )
                }
            </div>
        </div>
    );
}

export default LastChanceMOJIList;
