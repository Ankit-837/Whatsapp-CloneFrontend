import React from "react";
import "../style/ChatPage.css";
import Sidebar from "../components/Sidebar/Sidebar";
import { Outlet } from "react-router-dom";
import MemberList from "../components/MemberList/MemberList";
import ChatSelectionScreen from "../components/ChatSelectioScreen/ChatSelectionScreen";
import { useChatMember } from "../context/ChatMemberContext";
import ChatBox from "../components/ChatBox/ChatBox";

const ChatPage = () => {
  const { chatUser } = useChatMember();

  return (
    <div className="Chatpage-parent">
      <div className="sidebar">
        <Sidebar />
      </div>
      <div className="member-list">
        <Outlet />
      </div>
      <div className="bottom-bar">
        <Sidebar />
      </div>
      <div className="personal-chats">
        {chatUser ? <ChatBox /> : <ChatSelectionScreen />}
      </div>
    </div>
  );
};

export default ChatPage;
