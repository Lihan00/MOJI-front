import { useSelector } from "react-redux";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const UserJoinedMOJIListBoard = ( props ) => {
    const user = useSelector(state => state.user);
    const navigate = useNavigate()
    const [listcheck, setListcheck] = useState(new Array(3).fill(0))

    const listCheck = ( id ) => {
        const list = {...listcheck}
        if (listcheck[id] === 0) list[id] = 1
        else list[id] = 0
        setListcheck(list)
    }

    const detailDate = (a) => {
		const milliSeconds = new Date() - a;
		const seconds = milliSeconds / 1000;
		if (seconds < 60) return `방금 전`;
		const minutes = seconds / 60;
		if (minutes < 60) return `${Math.floor(minutes)}분 전`;
		const hours = minutes / 60;
		if (hours < 24) return `${Math.floor(hours)}시간 전`;
		const days = hours / 24;
		if (days < 7) return `${Math.floor(days)}일 전`;
		const weeks = days / 7;
		if (weeks < 5) return `${Math.floor(weeks)}주 전`;
		const months = days / 30;
		if (months < 12) return `${Math.floor(months)}개월 전`;
		const years = days / 365;
		return `${Math.floor(years)}년 전`;
	};

    const leave = (bungaeId) => {
        axios.post(`/bungae-members/leave?targetUserId=${user.id}&bungaeId=${bungaeId}`, {},
                {headers: { "Authorization": `Bearer ${user.token}`}}
            ).then(function(response) {
            }).catch(function(error) {
                alert("모지에서 나왔습니다.")
                window.location.reload();
            })
    }

    const deleteMoji = (bungaeId) => {
        axios.delete(`/bungae/${bungaeId}`,
                {headers: { "Authorization": `Bearer ${user.token}`}}
            ).then(function(response) {
                console.log(response)
                if(response.data.resultCode === 'SUCCESS') {
                    alert('모지가 삭제되었습니다.')
                    window.location.reload();
                }
                if(response.data.resultCode === 'FAILURE') alert('생성한 유저만 삭제가 가능합니다.')
            }).catch(function(error) {
                alert('모지 삭제에 실패하였습니다. 다시 시도해주세요.')
            })
    }

    return (
        <>
            <div className="listboard">
                <div className="listcontent" onClick={() => listCheck(props.idx)}>
                    <div style={{ fontSize: '2.5vh', fontWeight: '700'}}>{props.x.title}</div>
                    <div style={{ fontSize: '1.7vh', fontWeight: '600', marginTop: '1vh'}}>{props.x.content}</div>
                    <div style={{ fontSize: '1.7vh', fontWeight: '600', marginTop: '1vh'}}>{props.x.place}</div>
                    <div style={{ fontSize: '1.7vh', fontWeight: '600', marginTop: '1vh'}}>남은 시간: {detailDate(new Date(props.x.deadline))}</div>
                    <div className="listcontentbot">
                        <div style={{ marginLeft: '2vw', marginTop: '2vh', fontSize: '1.5vh', flex: '1'}}>추가 인원을 기다리는 중 {'('}{props.x.currentMemberCount}/{props.x.recruitingMembers}{')'}</div>
                            <div style={{ fontSize: '2vh', fontWeight: '600', textAlign: 'right', marginRight: '20px', flex: '1'}}>번개장: {props.x.masterUser}</div>
                        </div>
                </div>
                {listcheck[props.idx] === 1 && (<>
                        <hr/>
                        <div className="listattend"><div className="listattendbtn" onClick={() => leave(props.x.id)}>모지 나가기</div></div>
                        <div className="listattend"><div className="listattendbtn" onClick={() => deleteMoji(props.x.id)}>모지 삭제</div></div>
                    </>
                )}
            </div>
        </>
    )
}

export default UserJoinedMOJIListBoard;