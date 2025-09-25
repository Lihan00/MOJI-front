import React, {useState} from "react";
import styled from "styled-components";
import JoinedMOJIModal from "./JoinedMOJIModal";
import OpenModalButton from "./JoinedMOJIButton";
import UserJoinedMOJIList from "./UserJoinedMOJI/UserJoinedMOJIList";

const ModalContent = styled.div`
  height: 100%;
  width: 100%;
  padding: 5%;
  display: block;
  justify-content: center;
  align-items: center;

  h1 {
    color: #1979D2;
  }
`;

const Content = styled.div`
  padding: 5px;
  width: 100%;
  top: 20px;
  overflow-y: scroll;
`;

const MOJI_icon = styled.img`
  width: 48px;
  height: 48px;
  margin: auto;
`;

const JoinedMOJIBottomSheet = () => {
    const [isOpen, toggle] = useState(false);

    const handlOpenBottomSheet = (open) => toggle(open);

    return (
        <div className="ModalContainer">
            <OpenModalButton handlClick={() => handlOpenBottomSheet(true)}>
                <MOJI_icon
                    className="nav-icon"
                    src="img/bungae.png"
                    alt="nav_icon_board"
                />
            </OpenModalButton>
            <JoinedMOJIModal isOpen={isOpen} handleClose={() => handlOpenBottomSheet(false)}>
                <ModalContent>

                    <Content>
                        <UserJoinedMOJIList />
                    </Content>
                </ModalContent>
            </JoinedMOJIModal>
        </div>
    );
}

export default JoinedMOJIBottomSheet;
