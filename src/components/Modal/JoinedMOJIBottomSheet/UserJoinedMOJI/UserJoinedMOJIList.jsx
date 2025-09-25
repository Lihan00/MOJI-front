import React, {useEffect, useState} from "react";
import UserJoinedMOJI from "./UserJoinedMOJI";
import styled from "styled-components";
import {useSelector} from "react-redux/es/exports";
import axios from "axios";

const testData = {
    "resultCode": "SUCCESS",
    "msg": null,
    "data": [
        {
            "id": 2,
            "title": "호식당 번개 모집합니다.",
            "place": "호식당",
            "content": "호식당에서 식사하실분",
            "recruitingMembers": 3,
            "currentMemberCount": 2,
            "deadline": "2023-11-24T18:40:38.735",
            "masterUser": "홍윤기",
            "category": {
                "id": 1,
                "name": "음식",
                "imageUrl": "https://static.wtable.co.kr/image/production/service/recipe/2272/cc6b7242-274f-490e-b935-0d6b86aff2c2.jpg?size=800x800",
                "detail": "음식 카테고리",
                "createdAt": "2023-11-09T21:31:02.586752",
                "updatedAT": "2023-11-09T21:31:02.586752"
            }
        }
    ]
};

const Title = styled.h3`
  font-size: 30px;
  color: #006096;
  width: 90%;
  top: 0;
  padding-bottom: 15px;
  border-bottom: solid 1px black;
`;

const UserJoinedMOJIList = () => {
    const user = useSelector(state => state.user);

    const [data, setData] = useState([]);

    useEffect(() => {
        axios.get(`bungae/joined`, { headers: { Authorization: `Bearer ${user.token}` } })
            .then((response) => {
                setData(response.data.data);
            })
            .catch((error) => console.log(error))



    }, []);

    return(
        <>
            <Title>
                내가 참여중인 모지
            </Title>
            <UserJoinedMOJI data={data} />
        </>
    )
}

export default UserJoinedMOJIList;
