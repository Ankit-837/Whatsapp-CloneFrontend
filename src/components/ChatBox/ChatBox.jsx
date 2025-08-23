import React, { useState, useRef } from "react";
import {
  ArrowLeft,
  Video,
  MoreVertical,
  Paperclip,
  Smile,
  Send,
  Mic,
} from "lucide-react";
import { Message } from "../Message/Message";
import { DateSeparator } from "../Message/DateSeparator";
import { EmojiPickerModal } from "../Message/EmojiPickerModal";
import "./ChatBox.css";
import { useChatMember } from "../../context/ChatMemberContext";

const ChatBox = () => {
  const [messages, setMessages] = useState([
    { id: 1, text: "hello dheeraj kasise", time: "17:03", isOwn: true },
    { id: 2, text: "mai badiya bhai aap btao", time: "17:04", isOwn: false },
    {
      id: 3,
      text: "mai whatsapp clone bna rha hu",
      time: "17:04",
      isOwn: true,
      reactions: ["😮", "⚡"],
    },
  ]);
  const { chatUser, setChatUser } = useChatMember();

  const [inputMessage, setInputMessage] = useState("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [isTyping, setIsTyping] = useState(true);
  const fileInputRef = useRef(null);
  // console.log("this is the message ", inputMessage);

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      const newMessage = {
        id: Date.now(),
        text: inputMessage,
        time: new Date().toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
        }),
        isOwn: true,
      };
      setMessages([...messages, newMessage]);
      setInputMessage("");
      setShowEmojiPicker(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  const handleEmojiSelect = (emoji) => {
    setInputMessage((prev) => prev + emoji);
    // setShowEmojiPicker(false);
  };

  const handleFileUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const newMessage = {
        id: Date.now(),
        text: `📁 ${file.name}`,
        time: new Date().toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
        }),
        isOwn: true,
      };
      setMessages([...messages, newMessage]);
    }
  };

  return (
    <div className="chatbox-container">
      {/* Header */}
      <div className="chatbox-header">
        <button className="chatbox-back-btn" onClick={() => setChatUser("")}>
          <ArrowLeft size={20} />
        </button>

        <div className="chatbox-avatar">👨‍💼</div>

        <div className="chatbox-header-info">
          <h3 className="chatbox-contact-name">Virat Kohli</h3>
          <p className="chatbox-typing-status">
            {isTyping ? "Typing..." : "Online"}
          </p>
        </div>

        <div className="chatbox-header-actions">
          <button className="chatbox-header-btn">
            <Video size={20} />
          </button>
          <button className="chatbox-header-btn">
            <MoreVertical size={20} />
          </button>
        </div>
      </div>

      {/* Chat Area */}
      <div className="chatbox-chat-area">
        <DateSeparator date="Today" />
        {messages.map((message) => (
          <Message
            key={message.id}
            message={message.text}
            isOwn={message.isOwn}
            time={message.time}
            reactions={message.reactions}
          />
        ))}
        {/* <div className="messages-container">
          <div className="opponent-message">
            <Message />
          </div>
          <div className="own-message">
            <Message />
          </div>
        </div> */}
      </div>

      {/* Input Area */}
      <div className="chatbox-input-area">
        <input
          ref={fileInputRef}
          type="file"
          onChange={handleFileSelect}
          className="chatbox-hidden-input"
          accept="image/*,video/*,audio/*,.pdf,.doc,.docx"
        />

        <button onClick={handleFileUpload} className="chatbox-input-btn">
          <Paperclip size={20} />
        </button>

        <div className="chatbox-input-container">
          <input
            type="text"
            placeholder="Type a message"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            className="chatbox-message-input"
          />

          <button
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            className="chatbox-input-btn"
          >
            <Smile size={20} />
          </button>
        </div>

        {inputMessage.trim() ? (
          <button onClick={handleSendMessage} className="chatbox-send-btn">
            <Send size={18} />
          </button>
        ) : (
          <button className="chatbox-mic-btn">
            <Mic size={18} />
          </button>
        )}

        <div className="emojipicker-container">
          <EmojiPickerModal
            isOpen={showEmojiPicker}
            onEmojiSelect={handleEmojiSelect}
            onClose={() => setShowEmojiPicker(false)}
          />
        </div>
      </div>
    </div>
  );
};

export default ChatBox;
