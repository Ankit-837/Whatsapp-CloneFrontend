import React from "react";
import { Lock } from "lucide-react";

const ChatSelectionScreen = () => {
  const styles = {
    container: {
      backgroundColor: "#f3f4f6",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px",
      height: "100%",
    },
    illustrationContainer: {
      position: "relative",
      marginBottom: "40px",
    },
    laptop: {
      width: "280px",
      height: "200px",
      backgroundColor: "#4b5563",
      borderRadius: "12px 12px 4px 4px",
      position: "relative",
      boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)",
    },
    screen: {
      width: "240px",
      height: "150px",
      backgroundColor: "#1f2937",
      borderRadius: "8px",
      position: "absolute",
      top: "12px",
      left: "20px",
      overflow: "hidden",
      border: "3px solid #374151",
    },
    screenContent: {
      width: "100%",
      height: "100%",
      background: "linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)",
      position: "relative",
    },
    keyboard: {
      width: "200px",
      height: "8px",
      backgroundColor: "#374151",
      position: "absolute",
      bottom: "8px",
      left: "40px",
      borderRadius: "2px",
    },
    trackpad: {
      width: "40px",
      height: "25px",
      backgroundColor: "#9ca3af",
      position: "absolute",
      bottom: "-35px",
      left: "50%",
      transform: "translateX(-50%)",
      borderRadius: "4px",
    },
    laptopBase: {
      width: "300px",
      height: "20px",
      backgroundColor: "#374151",
      borderRadius: "0 0 12px 12px",
      position: "absolute",
      bottom: "-20px",
      left: "-10px",
      boxShadow: "0 5px 15px rgba(0, 0, 0, 0.3)",
    },
    // Message bubbles
    messageBubble1: {
      position: "absolute",
      top: "-20px",
      left: "-40px",
      backgroundColor: "#60a5fa",
      color: "white",
      padding: "8px 12px",
      borderRadius: "12px 12px 12px 4px",
      fontSize: "12px",
      maxWidth: "120px",
      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
      animation: "float 3s ease-in-out infinite",
    },
    messageBubble2: {
      position: "absolute",
      top: "20px",
      left: "-60px",
      backgroundColor: "#fbbf24",
      color: "#1f2937",
      padding: "8px 12px",
      borderRadius: "12px 12px 4px 12px",
      fontSize: "12px",
      maxWidth: "100px",
      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
      animation: "float 3s ease-in-out infinite 0.5s",
    },
    messageBubble3: {
      position: "absolute",
      top: "60px",
      left: "-30px",
      backgroundColor: "#60a5fa",
      color: "white",
      padding: "8px 12px",
      borderRadius: "12px 12px 12px 4px",
      fontSize: "12px",
      maxWidth: "110px",
      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
      animation: "float 3s ease-in-out infinite 1s",
    },
    messageBubble4: {
      position: "absolute",
      top: "-10px",
      right: "-50px",
      backgroundColor: "#60a5fa",
      color: "white",
      padding: "8px 12px",
      borderRadius: "12px 12px 12px 4px",
      fontSize: "12px",
      maxWidth: "130px",
      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
      animation: "float 3s ease-in-out infinite 1.5s",
    },
    messageBubble5: {
      position: "absolute",
      top: "40px",
      right: "-70px",
      backgroundColor: "#fbbf24",
      color: "#1f2937",
      padding: "8px 12px",
      borderRadius: "12px 12px 4px 12px",
      fontSize: "12px",
      maxWidth: "90px",
      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
      animation: "float 3s ease-in-out infinite 2s",
    },
    // Emoji faces in bubbles
    emoji: {
      fontSize: "14px",
      marginRight: "6px",
    },
    // Text content
    textContainer: {
      textAlign: "center",
      maxWidth: "500px",
    },
    mainTitle: {
      fontSize: "32px",
      fontWeight: "700",
      color: "#111827",
      margin: "0 0 16px 0",
      lineHeight: "1.2",
    },
    subtitle: {
      fontSize: "16px",
      color: "#6b7280",
      margin: "0 0 32px 0",
      lineHeight: "1.5",
    },
    encryptionContainer: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "8px",
      color: "#6b7280",
      fontSize: "14px",
    },
    lockIcon: {
      width: "16px",
      height: "16px",
      color: "#6b7280",
    },
  };

  return (
    <div style={styles.container}>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        
        @media (max-width: 640px) {
          .main-title { font-size: 24px !important; }
          .subtitle { font-size: 14px !important; }
          .laptop { width: 240px !important; height: 170px !important; }
          .screen { width: 200px !important; height: 125px !important; }
          .laptop-base { width: 260px !important; }
        }
      `}</style>

      <div style={styles.illustrationContainer}>
        {/* Laptop */}
        <div style={styles.laptop}>
          <div style={styles.screen}>
            <div style={styles.screenContent}></div>
          </div>
          <div style={styles.keyboard}></div>
          <div style={styles.trackpad}></div>
        </div>
        <div style={styles.laptopBase}></div>

        {/* Floating Message Bubbles */}
        <div style={styles.messageBubble1}>
          <span style={styles.emoji}>😊</span>
          How are you doing today?
        </div>

        <div style={styles.messageBubble2}>
          <span style={styles.emoji}>😊</span>
          Great! Thanks for asking
        </div>

        <div style={styles.messageBubble3}>
          <span style={styles.emoji}>😊</span>
          Let's catch up soon
        </div>

        <div style={styles.messageBubble4}>
          <span style={styles.emoji}>😊</span>
          Hope you're having a good day!
        </div>

        <div style={styles.messageBubble5}>
          <span style={styles.emoji}>😊</span>
          Talk soon!
        </div>
      </div>

      <div style={styles.textContainer}>
        <h1 style={styles.mainTitle} className="main-title">
          Select a conversation to start chatting
        </h1>

        <p style={styles.subtitle} className="subtitle">
          Choose a contact from the list on the left to begin messaging.
        </p>

        <div style={styles.encryptionContainer}>
          <Lock style={styles.lockIcon} />
          <span>Your personal messages are end-to-end encrypted</span>
        </div>
      </div>
    </div>
  );
};

export default ChatSelectionScreen;
