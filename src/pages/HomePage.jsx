import React, { useState } from "react";
import "../style/HomePage.css";
import { QrCode, GoogleAuth, GuessLogo } from "../assets";
import { useNavigate } from "react-router-dom";
import QrCodeHome from "../components/QrCodeHome/QrCodeHome";
import Login from "../components/Login";

const HomePage = () => {
  const [showLogin, setShowLogin] = useState(false);
  return (
    <div className="HomePage-container">
      <div className="header-bar">
        <div className="logo">
          <img src={GuessLogo} alt="" className="image-logo" />
        </div>
      </div>

      {showLogin === true ? (
        <Login setShowLogin={setShowLogin} showLogin={showLogin} />
      ) : (
        <QrCodeHome setShowLogin={setShowLogin} showLogin={showLogin} />
      )}
    </div>
  );
};

export default HomePage;
