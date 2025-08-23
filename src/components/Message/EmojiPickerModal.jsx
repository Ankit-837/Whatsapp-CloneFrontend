import React from "react";
import "./Message.css";
import EmojiPicker from "emoji-picker-react";

export const EmojiPickerModal = ({ isOpen, onEmojiSelect, onClose }) => {
  if (!isOpen) return null;

  const handleEmojiClick = (emojiObject, event) => {
    // emojiObject.emoji contains the emoji character
    onEmojiSelect(emojiObject.emoji);
  };

  return (
    <div className="emoji-modal">
      <div className="emoji-popup">
        <EmojiPicker onEmojiClick={handleEmojiClick} />
      </div>
    </div>
  );
};
