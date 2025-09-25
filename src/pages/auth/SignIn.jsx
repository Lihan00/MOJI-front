import "./SignIn.css";
import {useEffect, useState} from "react";
import {setUser} from "../../services/user";
import {useDispatch} from "react-redux";
import {useNavigate} from "react-router-dom";
import {useSelector} from "react-redux/es/exports";
import {signIn} from "../../services/api/Auth";
import {getUser} from "../../services/api/User";

const SignIn = () => {
    const user = useSelector(state => state.user);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [id, setId] = useState("");
    const [pw, setPw] = useState("");

    useEffect(() => {
        const interval = setInterval(() => {
            if (user.isLogin) {
                navigate('/');
            }
        }, 500)

        return clearInterval(interval);
    }, [])

    const handleSignIn = async () => {

        if (!(id !== "" && pw !== "")) {
            return alert("아이디와 비밀번호를 올바르게 작성해주세요.");
        }

        try {
            const encodedId = encodeURIComponent(id);
            const encodedPw = encodeURIComponent(pw);
            const response = await signIn(encodedId, encodedPw);
            console.log(response);

            if(response.status === 200) {
                const token = response.data.data.token;
                const userInfo = await getUser(id, token);

                dispatch(
                    setUser(
                        token,
                        userInfo.data.data.anonymity,
                        userInfo.data.data.nickname,
                        userInfo.data.data.id,
                        userInfo.data.data.email,
                        userInfo.data.data.bio,
                        userInfo.data.data.grade,
                        userInfo.data.data.number
                    )
                );
                navigate('/');
            } else {
                alert("아이디가 존재하지 않습니다.");
            }
        } catch (e) {
            alert("아이디가 존재하지 않거나 비밀번호가 틀렸습니다" + e);
        }
    }

    const handleOnKeyPress = e => {
        if (e.key === 'Enter') {
          handleSignIn()
        }
      };

    return (
        <div className="SignInLayout">
            <div className="SignInForm">
                <div className="FormContainer">
                    <h2 className="FormTitle">Sign In</h2>
                    <div className="Form">
                        <h3 className="FormTitle3"> ID (Email)</h3>
                        <input className="FormInput" onChange={(e) => setId(e.target.value)}></input>
                        <h3 className="FormTitle3"> Password</h3>
                        <input onKeyPress={handleOnKeyPress} type="password" className="FormInput" onChange={(e) => setPw(e.target.value)}></input>
                    </div>
                </div>
                <div className="SignInSubmit" onClick={() => handleSignIn()}>
                    Sign In
                </div>
            </div>

            <div className="SocialLoginContainer">
                <div className="SocialLoginButton">
                    <img className="SocialLoginImage" src="img/naver.png" alt="naver icon png"/>
                    <span className="SocialLoginDes">Naver 계정으로 로그인</span>
                </div>
                <div className="SocialLoginButton">
                    <img className="SocialLoginImage" src="img/kakao.png" alt="kakao icon png"/>
                    <span className="SocialLoginDes">Kakao 계정으로 로그인</span>
                </div>
            </div>

            <div className="SignUpContainer">
                <span className="SignUpDescription">MOJI가 처음이신가요? <a className="SignUpLink"
                                                                     href={"/SignUp"}>이메일로 회원가입</a></span>
            </div>
        </div>


    );
};

export default SignIn;
