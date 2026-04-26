import { useNavigate } from "react-router-dom";
import "./Login.css";
function Login() {
  const navigate = useNavigate();

  const handleSignIn = () => {
    // No authentication → direct navigation
    navigate("/browse");
  };

  return (
    <div className="login-container">
      <div className="overlay">
        <div className="login-box">
          <h1 className="logo">NETFLIX</h1>

          <h2>Sign In</h2>

          <input type="text" placeholder="Email or mobile number" />
          <input type="password" placeholder="Password" />

          <button onClick={handleSignIn}>Sign In</button>

          <p className="info-text">
            (Authentication disabled — click Sign In to continue)
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;