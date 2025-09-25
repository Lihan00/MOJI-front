import React from "react";
import { motion } from "framer-motion";
import styled from "styled-components";

const JoinedMOJIButton = styled(motion.button)`
  position: fixed;\
  bottom: 10%;
  right: 20px;
  width: 65px;
  height: 65px;
  border-radius: 50%;
  background-color: #1D8FF8;
  color: white;
  border: none;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
`;
const animatedOpenButton = ({ children, handlClick }) => {
    return (
        <JoinedMOJIButton
            onClick={handlClick}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
        >
            {children}
        </JoinedMOJIButton>
    );
};

export default animatedOpenButton;
