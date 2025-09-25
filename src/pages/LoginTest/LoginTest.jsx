import { useEffect } from "react";
import { useSelector } from "react-redux/es/exports";
import { useNavigate } from "react-router-dom";

function LoginTest() {
  const user = useSelector(state => state.user);
  const navigate = useNavigate()

  useEffect(() => {
    if( !user.isLogin ) { 
        navigate('/signin')
        alert('로그인이 필요합니다')
    }
  }, [])

  return (
    <>
      
    </>
  );
}

export default LoginTest;
