import "./LastChanceMOJI.css";
import {useEffect, useState} from "react";
import Deadline from "./Deadline";

/**
 *
 * @param title {String}
 * @param place {String}
 * @param deadline {String} ISO
 * @param memberLimitLeft {Number}
 * @param masterUser {String}
 * @returns {JSX.Element}
 * @constructor
 */
const LastChanceMOJI = ({title, place, deadline, memberLimitLeft, masterUser}) => {

    return (
        <div className="LastChanceBanner">
            <div className="Header">
                <div className="Title">{title}</div>
                <div className="LocationContainer">
                    <img className="LocationIcon" src={"img/geo-alt-fill.png"} alt="place_icon"/>
                    <div className="Place">{place}</div>
                </div>
            </div>
            <div className="ContentContainer">
                <div className="Content">
                    <div className="MasterUser">번개장: {masterUser}</div>
                    <div className="DeadLineContainer">
                        <Deadline targetDate={deadline}/>
                    </div>
                </div>
                <div className="JoinButton">
                    <div className="JoinButtonContent">
                        <div className="PersonIcon">
                            <img className="PersonIcon" src={"img/person_icon.png"} alt="person_icon"/>
                        </div>
                        <div className="MemberLimitLeft">{memberLimitLeft}자리 남음</div>
                    </div>
                    <div className="RightArrowIcon">
                        <img className="ChevronRightIcon" src={"img/chevron_right.png"} alt="person_icon"/>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LastChanceMOJI;
