import React from "react";
import styled from "styled-components";
import {motion, AnimatePresence} from "framer-motion";

const Overlay = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  width: 99%;
  height: 100%;
  background: rgba(0, 0, 0, 0.3);
`;

const ModalContainer = styled(motion.div)`
  width: 100%;
  height: 90%;
  background-color: white;
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  border-radius: 12px;
  overflow: auto;
`;

const CloseButton = styled.svg`
  width: 20px;
  height: 20px;
  position: absolute;
  right: 18px;
  top: 18px;
  cursor: pointer;
`;

const modalVariant = {
    initial: {opacity: 0},
    isOpen: {opacity: 1},
    exit: {opacity: 0}
};

const containerVariant = {
    initial: { top: "100%", transition: { type: "spring" } },
    isOpen: { top: "10%" },
    exit: { top: "100%" }
};

const JoinedMOJIModal = ({ handleClose, children, isOpen }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <Overlay
                    initial={"initial"}
                    animate={"isOpen"}
                    exit={"exit"}
                    variants={modalVariant}
                    onClick={handleClose}
                >
                    <ModalContainer
                        variants={containerVariant}
                        onClick={event => event.stopPropagation()}
                    >
                        <CloseButton
                            onClick={handleClose}
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20.39 20.39"
                        >
                            <title>close</title>
                            <line
                                x1="19.39"
                                y1="19.39"
                                x2="1"
                                y2="1"
                                fill="none"
                                stroke="#5c3aff"
                                strokeLinecap="round"
                                strokeMiterlimit="10"
                                strokeWidth="2"
                            />
                            <line
                                x1="1"
                                y1="19.39"
                                x2="19.39"
                                y2="1"
                                fill="none"
                                stroke="#006096"
                                strokeLinecap="round"
                                strokeMiterlimit="10"
                                strokeWidth="2"
                            />
                        </CloseButton>
                        {children}
                    </ModalContainer>
                </Overlay>
            )}
        </AnimatePresence>
    );
};

export default JoinedMOJIModal;
