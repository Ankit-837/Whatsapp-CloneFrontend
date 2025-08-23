import React, { useState } from "react";
import "./MemberList.css";
import { FaCirclePlus } from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";
import { ChatMember } from "../ChatMember/ChatMember";
import { GoogleAuth } from "../../assets";

const MemberList = () => {
  const [searchValue, SetSearchValue] = useState();
  console.log("this is the value of input", searchValue);
  const Dp = GoogleAuth;
  return (
    <div className="memberlist-parent">
      <div className="chat-first">
        <h4 className="chat-heading">Chats</h4>
        <span className="plus-icons">
          <FaCirclePlus />
        </span>
      </div>
      <div className="search-bar">
        <div className="search-bar-input">
          <span className="search-bar">
            <FaSearch color="gray" />
          </span>
          <input
            type="text"
            placeholder="start new chat and search here..."
            onChange={(e) => SetSearchValue(e.target.value)}
          />
        </div>
      </div>
      <div className="chatMember-list">
        {[1, 2, 3, 4, 5, 6,8,9,10,11,12,13,12,12,12,12,2,1221].map((it, index) => (
          <ChatMember newMessage={index}  Dp={Dp} />
        ))}
      </div>
    </div>
  );
};

export default MemberList;
