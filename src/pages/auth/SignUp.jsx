import axios from "axios";
import {useState} from "react";
import {useNavigate} from "react-router-dom";
import {signUp} from "../../services/api/Auth";
import "./SignUp.css";

const SignUp = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const [num, setNum] = useState(0);
    const [pw, setPw] = useState("");
    const [pw2, setPw2] = useState("");

    const handleSignUp = async () => {

        if (pw !== pw2) {
            return alert("비밀번호가 다릅니다");
        }

        if (!(email !== "" && name !== "" && num !== 0 && pw !== "" && pw2 !== "")) {
            return alert("빈칸을 채워주세요.");
        }

        try {
            const response = await signUp(email, name, num, pw);

            if (response.status === 200) {
                alert("회원가입이 완료되었습니다. 로그인 후 이용해주세요!");
                navigate("/SignIn");
            } else {
                console.log(`Response: ${response.status}`);
                alert("잘못된 값을 입력하거나 이미 존재하는 아이디입니다");
            }

        } catch (error) { //axios throw error if NOT status startsWith "2" ex) 2xx
            alert("잘못된 값을 입력하거나 이미 존재하는 아이디입니다");
        }
    }

    return (
        <>
            <div className="signUp">
                <div className="signForm">
                    <div className="signUpTitle">Sign Up</div>
                    <div className="signUpInfo">이름</div>
                    <input
                        className="signUpInput"
                        onChange={(e) => setName(e.target.value)}
                    ></input>
                    <div className="signUpInfo">이메일</div>
                    <input
                        className="signUpInput"
                        onChange={(e) => setEmail(e.target.value)}
                    ></input>
                    <div className="signUpInfo">학번</div>
                    <input
                        className="signUpInput"
                        onChange={(e) => setNum(e.target.value)}
                    ></input>
                    <div className="signUpInfo">비밀번호</div>
                    <input
                        type="password"
                        className="signUpInput"
                        onChange={(e) => setPw(e.target.value)}
                    ></input>
                    <div className="signUpInfo">비밀번호 확인</div>
                    <input
                        type="password"
                        className="signUpInput"
                        onChange={(e) => setPw2(e.target.value)}
                    ></input>
                    <div className="signUpSub" onClick={() => handleSignUp()}>Submit</div>
                </div>
            </div>
        </>
    );
};

export default SignUp;
