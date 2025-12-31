import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../context/firebase";
import { useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import Logo from "../Images/Logo.png"
import mainLogo from "../Images/mainLogo.png"
import { useTheme } from "../context/ThemeContext";

const Login = () => {
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
    }
  };
    const { theme } = useTheme();

  return (
    <div className="container-fluid  m- auto relative h-screen">
      <div className="row">
        <div className="LoginWrapper absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="LogoWrap my-5 flex justify-center">
            <img src={theme === "dark" ? Logo : mainLogo} alt="Logo" loading="lazy" width={225}/>
          </div>
          <button className="text-center m-auto font-bold flex gap-5 items-center justify-center cursor-pointer" onClick={handleGoogleLogin}>
            Sign in with Google <span><FcGoogle /></span>
          </button>
        </div>
      </div>
    </div>
  )
}
export default Login;