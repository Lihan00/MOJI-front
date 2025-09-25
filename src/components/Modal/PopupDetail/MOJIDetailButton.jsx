import React from "react";
import { motion } from "framer-motion";
import styled from "styled-components";

const OpenModalButton = styled(motion.button)`
  width: 130px;
  height: 35px;
  padding-left: 10px;
  padding-right: 10px;
  background: #3297F2;
  border: none;
  border-radius: 999px;
  overflow: hidden;
  justify-content: space-between;
  align-items: center;
  display: flex;
  
  &:hover {
    background: #5ab0f4;
  }
`;

const MOJIDetailButton = ({ children, handlClick }) => {
    return (
        <OpenModalButton
            onClick={handlClick}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
        >
            {children}
        </OpenModalButton>
    );
};

export default MOJIDetailButton;
