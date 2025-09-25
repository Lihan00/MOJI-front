import {useEffect, useRef} from "react";

/**
 * 멘션 markup을 bold로 적용하여 Node로 반환한다.
 * @param {string} message
 * @returns {JSX.Element}
 */
export const MentionProcess = ({message}) => {
  const re = /@\[(?<name>[\w|ㄱ-ㅎ|ㅏ-ㅣ|가-힣]+)\]\([0-9]+\)/g
  const reMessage = message.replaceAll(re,
    "<b style='background-color: #00000055;'>$<name></b>"
  );
  /**
   * @type {React.MutableRefObject<HTMLDivElement>}
   */
  const ref = useRef(null);

  useEffect(() => {
    if(ref !== null) {
      ref.current.innerHTML = reMessage
    }
  }, []);

  return <div ref={ref}></div>
}