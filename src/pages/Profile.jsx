import React, { useState, useRef } from "react";
import { Edit3 } from "lucide-react";
import "../style/Profile.css";

const Profile = () => {
  const [name, setName] = useState("Dheeraj Agrahari");
  const [about, setAbout] = useState("");
  const [isEditingName, setIsEditingName] = useState(false);
  const [isEditingAbout, setIsEditingAbout] = useState(false);

  const [profileImage, setProfileImage] = useState(null);
  const [tempImage, setTempImage] = useState(null);

  const [showPreview, setShowPreview] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);

  const fileInputRef = useRef(null);

  const handleNameSave = () => setIsEditingName(false);
  const handleAboutSave = () => setIsEditingAbout(false);

  const handleKeyPress = (e, saveFn) => {
    if (e.key === "Enter") saveFn();
  };

  // when user picks file
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setTempImage(e.target.result);
        setShowPreview(true); // open preview immediately
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageClick = () => setShowUpdateModal(true);

  const handleUpdatePhoto = () => {
    setShowUpdateModal(false);
    fileInputRef.current?.click(); // open file picker
  };

  const handleRemovePhoto = () => {
    setProfileImage(null);
    setTempImage(null);
    setShowUpdateModal(false);
  };

  const handleCancelUpdate = () => {
    setTempImage(null);
    setShowPreview(false);
  };

  const handleConfirmUpdate = () => {
    setProfileImage(tempImage);
    setTempImage(null);
    setShowPreview(false);
  };

  const defaultProfileImage =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Ccircle cx='100' cy='100' r='100' fill='%23e0e0e0'/%3E%3Ccircle cx='100' cy='80' r='35' fill='%23999'/%3E%3Cpath d='M50 170c0-30 22.5-50 50-50s50 20 50 50' fill='%23999'/%3E%3C/svg%3E";

  return (
    <div className="profile-container">
      <div className="profile-card">
        {/* Header */}
        <div className="profile-header">
          <h1 className="profile-title">Profile</h1>
        </div>

        {/* Profile Image */}
        <div className="profile-image-container">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden-input"
          />

          <div className="profile-image-wrapper" onClick={handleImageClick}>
            <img
              className="profile-image"
              src={profileImage || defaultProfileImage}
              alt="Profile"
            />
            <div className="image-overlay">
              {profileImage ? "Change Photo" : "Add Photo"}
            </div>
          </div>
        </div>

        {/* Name Field */}
        <div className="field-container">
          <label className="field-label">Your Name</label>
          <div className="field-content">
            {isEditingName ? (
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onBlur={handleNameSave}
                onKeyPress={(e) => handleKeyPress(e, handleNameSave)}
                className="field-input"
                autoFocus
              />
            ) : (
              <span className="field-text">{name}</span>
            )}
            <button className="edit-btn" onClick={() => setIsEditingName(true)}>
              <Edit3 className="edit-icon" />
            </button>
          </div>
        </div>

        {/* About Field */}
        <div className="about-field">
          <label className="field-label">About</label>
          <div className="field-content">
            {isEditingAbout ? (
              <input
                type="text"
                value={about}
                onChange={(e) => setAbout(e.target.value)}
                onBlur={handleAboutSave}
                onKeyPress={(e) => handleKeyPress(e, handleAboutSave)}
                className="field-input"
                placeholder="Add something about yourself"
                autoFocus
              />
            ) : (
              <span className={about ? "field-text" : "about-text"}>
                {about || "Add something about yourself"}
              </span>
            )}
            <button
              className="edit-btn"
              onClick={() => setIsEditingAbout(true)}
            >
              <Edit3 className="edit-icon" />
            </button>
          </div>
        </div>

        <div className="Update-btn">
          <button className="updt-btn">
            Update Profile
          </button>
        </div>
      </div>


      {/* Update Photo Modal */}
      {showUpdateModal && (
        <div className="update-modal">
          <div className="update-modal-content">
            <button className="update-option" onClick={handleUpdatePhoto}>
              Update Photo
            </button>
            {profileImage && (
              <button
                className="update-option danger"
                onClick={handleRemovePhoto}
              >
                Remove Photo
              </button>
            )}
            <button
              className="update-option"
              onClick={() => setShowUpdateModal(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {showPreview && tempImage && (
        <div className="preview-modal">
          <img src={tempImage} alt="Preview" className="preview-image" />
          <div className="preview-actions">
            <button className="cancel-btn" onClick={handleCancelUpdate}>
              Cancel
            </button>
            <button className="confirm-btn" onClick={handleConfirmUpdate}>
              Update
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
