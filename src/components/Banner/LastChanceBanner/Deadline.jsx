import "./Deadline.css";
import { useEffect, useState } from "react";
import {calculateTimeLeft} from "../../../utils/HelperFunctions";

const Deadline = (targetDate) => {

    const [timeRemaining, setTimeRemaining] = useState({});

    useEffect(() => {
        const intervalId = setInterval(() => {
            setTimeRemaining(calculateTimeLeft(targetDate));
        }, 1000);

        return () => clearInterval(intervalId);
    }, [targetDate]);

    if(timeRemaining.days >= 1) {
        return <div className="DeadLine">마감까지: {(timeRemaining.days)}일 {timeRemaining.hours}시간</div>
    } else if(timeRemaining.hours >= 1) {
        return <div className="DeadLine">마감까지: {(timeRemaining.hours)}시간 {(timeRemaining.minutes)}분</div>
    } else if(timeRemaining.minutes >= 1) {
        return <div className="DeadLine">마감까지: {(timeRemaining.minutes)}분 {timeRemaining.seconds}</div>
    }
    return <div className="DeadLine">마감까지: {(timeRemaining.minutes)}분 {timeRemaining.seconds}초</div>
}

export default Deadline;
