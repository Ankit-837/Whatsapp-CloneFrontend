import React, { useState } from "react";
import "./Sidebar.css";
import { FaWhatsapp } from "react-icons/fa";
import { CgMediaLive } from "react-icons/cg";
import { RxAvatar } from "react-icons/rx";
import { IoSettings } from "react-icons/io5";
import { NavLink, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const [isStatus, setIsStatus] = useState(false);
  const [isProfile, setIsProfile] = useState(false);
  const [isSetting, setIsSetting] = useState(false);
  const navigate = useNavigate();

  const Icons = [
    {
      icon: <FaWhatsapp />,
      route: "/",
    },
    {
      icon: <CgMediaLive />,
      route: "/status",
    },
  ];
  const RouteHandler = (path) => {
    navigate(path);
  };
  return (
    <div className="sidebar-parent">
      <div className="sidebar-child">
        {Icons.map((item, index) => (
          <div
            className="icons-sidebar status-icon"
            onClick={() => RouteHandler(item.route)}
          >
            {item.icon}
          </div>
        ))}
      </div>

      <div className="sidebar-child">
        <div
          className="icons-sidebar profile-icon"
          onClick={() => navigate("/profile")}
        >
          <img
            src="https://png.pngtree.com/png-clipart/20230927/original/pngtree-man-avatar-image-for-profile-png-image_13001877.png"
            alt=""
          />
        </div>
        <NavLink className="icons-sidebar" to="/setting" end>
          <IoSettings />
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
