import "./TestLastChanceMOJI.css";

import styled from "styled-components";
import {useState} from "react";
import Deadline from "../LastChanceBanner/Deadline";
import MOJIDetailButton from "../../Modal/PopupDetail/MOJIDetailButton";
import MOJIDetailModal from "../../Modal/PopupDetail/MOJIDetailModal";
import MOJIDetail from "../../Modal/PopupDetail/MOJIDetail";
import axios from "axios";
import { useSelector } from "react-redux";

const ModalContent = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`;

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
const TestLastChanceMOJI = ({key, title, place, deadline, memberLimitLeft, masterUser}) => {
    const user = useSelector(state => state.user)
    
    function handlOpenModal(bungaeId) {
        axios.post(`/bungae-members/${bungaeId}`, {},
                {headers: { "Authorization": `Bearer ${user.token}`}}
            ).then(function(response) {

            }).catch(function(error) {
                if(error.response.status === 406) alert('모집 인원이 가득 찼습니다')
                else if (error.response.status === 500) alert('이미 참여한 모지입니다')
                else alert('모지 참가에 실패하였습니다. 다시 시도해주세요.')
            })
    }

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
                <MOJIDetailButton handlClick={() => handlOpenModal(key)}>
                    <div className="JoinButtonContent">
                        <div className="PersonIcon">
                            <img className="PersonIcon" src={"img/person_icon.png"} alt="person_icon"/>
                        </div>
                        <div className="MemberLimitLeft">{memberLimitLeft}자리 남음</div>
                    </div>
                    <div className="RightArrowIcon">
                        <img className="ChevronRightIcon" src={"img/chevron_right.png"} alt="person_icon"/>
                    </div>
                </MOJIDetailButton>
            </div>
        </div>
    );
}

export default TestLastChanceMOJI;
