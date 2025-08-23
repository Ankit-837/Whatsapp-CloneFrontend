import React from "react";
import "./ChatMember.css";
import { FaUserAlt } from "react-icons/fa";
import { useChatMember } from "../../context/ChatMemberContext";
import { useNavigate } from "react-router-dom";

export const ChatMember = ({ newMessage, Dp }) => {
  const { setChatUser } = useChatMember();
  const navigate = useNavigate();

  const handleClick = () => {
    if (window.innerWidth <= 850) {
      // Navigate to chat page on small screens
      navigate("/chat"); // you can make it dynamic with an id
    } else {
      // Set context on larger screens
      setChatUser({
        name: "Ankit",
        Profile: "Img",
        message: "hello",
      });
    }
  };

  return (
    <div className="chat-member" onClick={handleClick}>
      <div className={Dp ? "Dpimg" : "Avatar-img"}>
        {Dp ? <img src={Dp} alt="Dp" /> : <FaUserAlt />}
      </div>
      <div className="content-name">
        <h4>Ankit Chopra</h4>
        <div className="message">Hello there</div>
      </div>

      <div className="newmessage">
        <span>+{newMessage}</span>
      </div>
    </div>
  );
};
