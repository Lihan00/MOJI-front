import styled from "styled-components";
import {AnimatePresence, motion} from "framer-motion";
import React, {useState} from "react";

const Overlay = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  width: 99%;
  height: 100%;
  background: rgba(0, 0, 0, 0.3);
`;

const DrawerContainer = styled(motion.div)`
  position: fixed;
  top: 0;
  width: 80%;
  height: 100vh;
  background-color: white;
  overflow: auto;
`

const modalVariant = {
  initial: {opacity: 0},
  animate: {opacity: 1},
  exit: {opacity: 0}
}

const containerVariant = {
  initial: { right: "-100%", transition: { type: "spring" } },
  animate: { right: "0%" },
  exit: { right: "-100%" }
}

const AnimatedOptionButton = ({children}) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div>
      <img onClick={()=>setIsOpen(true)}
           className="chatRoomMenu"
           src="/img/menu.png"
           alt="menu_icon" />
      <AnimatePresence>
        {isOpen && (
          <Overlay
            initial={"initial"}
            animate={"animate"}
            exit={"exit"}
            variants={modalVariant}
            onClick={()=>setIsOpen(false)}>
            <DrawerContainer
              variants={containerVariant}
              onClick={event => event.stopPropagation()}>
              {children}
            </DrawerContainer>
          </Overlay>
        )}
      </AnimatePresence>
    </div>
  )
}

export default AnimatedOptionButton;
