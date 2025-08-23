import { createContext, useContext, useState } from "react";

const ChatMemberContext = createContext();

export const ChatMemberProvider = ({ children }) => {
  const [chatUser, setChatUser] = useState(null);
  return (
    <ChatMemberContext.Provider value={{ chatUser, setChatUser }}>
      {children}
    </ChatMemberContext.Provider>
  );
};

export const useChatMember = () => useContext(ChatMemberContext);
