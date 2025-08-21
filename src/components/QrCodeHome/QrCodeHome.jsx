import React from "react";
import "../../style/HomePage.css";
import { QrCode, GoogleAuth } from "../../assets/index";
import { useNavigate } from "react-router-dom";

const QrCodeHome = ({ setShowLogin, showLogin }) => {
  const navigate = useNavigate();
  const rules = [
    {
      content: "First Ensure Create Account Using Signup",
      value: 1,
    },
    {
      content: "Login with your Creditentials",
      value: 2,
    },
    {
      content: "Make Sure Password must be Strong",
      value: 3,
    },
    {
      content: "Enjoy Chats with Your Known Person",
      value: 4,
    },
  ];
  const LoginHandler = () => {
    setShowLogin(!showLogin);
  };
  return (
    <div className="homepage-content-container">
      <div className="box-content-child">
        <div className="content-part">
          <h3 className="heading-login">Steps to log in</h3>
          <ul className="list-part-rules">
            {rules.map((it, index) => (
              <li key={index}>
                {" "}
                <span className="number-circle">{it.value}</span>
                <span className="rules-content">{it.content}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="qr-part-googleAuthentication">
          <div className="image-qr-code">
            <img src={QrCode} alt="" />
            <button className="auth-with-google">
              <span>Log In With Google</span>
              <img src={GoogleAuth} alt="" />
            </button>
          </div>

          <div className="login-info">
            <p className="login-btn-info">
              Already Have an Account?{" "}
              <button className="btn-login" onClick={LoginHandler}>
                Login
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QrCodeHome;
