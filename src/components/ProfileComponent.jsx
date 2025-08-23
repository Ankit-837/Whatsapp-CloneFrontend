import React, { useState, useRef } from "react";
import { Plus, Check, User, Upload } from "lucide-react";
import "../style/ProfileComponent.css";
import { useNavigate } from "react-router-dom";

const ProfileComponent = () => {
  const [selectedAvatar, setSelectedAvatar] = useState(2);
  const [customImage, setCustomImage] = useState(null);
  const [username, setUsername] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const avatars = ["👩‍💼", "👨‍💼", "👩‍🦰", "👨‍🦲", "👩‍🦳", "👨‍🦱"];

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setCustomImage(e.target.result);
        setSelectedAvatar(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreateProfile = () => {
    if (username && agreedToTerms) setPreviewMode(true);
  };

  const handleEditProfile = () => setPreviewMode(false);

  if (previewMode) {
    return (
      <div className="profile-container-component">
        <div className="profile-card">
          <div className="preview-content">
            <div className="preview-avatar-container">
              <div className="preview-avatar">
                {customImage ? (
                  <img src={customImage} alt="Profile" className="avatar-img" />
                ) : (
                  <span className="preview-avatar-emoji">
                    {avatars[selectedAvatar]}
                  </span>
                )}
              </div>
            </div>
            <h2 className="preview-username">{username}</h2>

            <button
              className="create-btn enabled"
              onClick={() => navigate("/")}
            >
              <span>Update Profile</span>
            </button>
            <button
              className="create-btn  edit-btn"
              onClick={handleEditProfile}
            >
              <span>Edit Profile</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-container-component">
      <div className="profile-card">
        <div className="profile-content">
          {/* Avatar Section */}
          <div className="avatar-section">
            <div className="selected-avatar-container">
              <div className="selected-avatar">
                {customImage ? (
                  <img
                    src={customImage}
                    alt="Selected"
                    className="avatar-img"
                  />
                ) : (
                  <span className="selected-avatar-emoji">
                    {avatars[selectedAvatar]}
                  </span>
                )}
              </div>
              <button
                className="add-btn"
                onClick={() => fileInputRef.current?.click()}
              >
                <Plus size={16} />
              </button>
            </div>
            <p className="avatar-text">Choose an avatar:</p>
          </div>

          {/* Avatar Options */}
          <div className="avatar-grid">
            {avatars.map((avatar, index) => (
              <button
                key={index}
                onClick={() => {
                  setSelectedAvatar(index);
                  setCustomImage(null);
                }}
                className={
                  selectedAvatar === index && !customImage
                    ? "avatar-option selected"
                    : "avatar-option"
                }
              >
                {avatar}
              </button>
            ))}
          </div>

          {/* Upload Image */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden-input"
          />

          <button
            className="upload-btn"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={20} />
            <span>Upload from computer</span>
          </button>

          {/* Username Input */}
          <div className="input-container">
            <div className="input-wrapper">
              <User className="input-icon" />
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="input"
              />
            </div>
          </div>

          {/* Checkbox */}
          <div className="checkbox-container">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
                className="checkbox-input"
              />
              <div className={`checkbox ${agreedToTerms ? "checked" : ""}`}>
                {agreedToTerms && <Check size={12} />}
              </div>
              <span className="checkbox-text">
                I agree to the{" "}
                <span className="terms-link">Terms and Conditions</span>
              </span>
            </label>
          </div>

          {/* Create Profile */}
          <button
            onClick={handleCreateProfile}
            disabled={!username || !agreedToTerms}
            className={`create-btn ${
              username && agreedToTerms ? "enabled" : "disabled"
            }`}
          >
            <Check size={20} />
            <span>Create Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileComponent;
