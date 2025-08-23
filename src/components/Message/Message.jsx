export const Message = ({ message, isOwn, time, reactions }) => {
  const messageStyles = {
    container: {
      display: "flex",
      justifyContent: isOwn ? "flex-end" : "flex-start",
      marginBottom: "8px",
      paddingLeft: "16px",
      paddingRight: "16px",
    },
    bubble: {
      maxWidth: "70%",
      minWidth: "60px",
      backgroundColor: isOwn ? "#005c4b" : "#262d31",
      color: "white",
      padding: "8px 12px 4px 12px",
      borderRadius: isOwn ? "12px 12px 4px 12px" : "12px 12px 12px 4px",
      position: "relative",
      wordWrap: "break-word",
    },
    text: {
      fontSize: "14px",
      lineHeight: "1.4",
      marginBottom: "4px",
    },
    time: {
      fontSize: "11px",
      color: isOwn ? "#b8d3d0" : "#8696a0",
      textAlign: "right",
      marginTop: "2px",
      display: "flex",
      alignItems: "center",
      justifyContent: "flex-end",
      gap: "4px",
    },
    reactions: {
      position: "absolute",
      bottom: "-12px",
      right: isOwn ? "8px" : "auto",
      left: isOwn ? "auto" : "8px",
      backgroundColor: "#1f2937",
      borderRadius: "12px",
      padding: "2px 6px",
      fontSize: "12px",
      display: "flex",
      gap: "2px",
    },
  };

  return (
    <div style={messageStyles.container}>
      <div style={messageStyles.bubble}>
        <div style={messageStyles.text}>{message}</div>
        <div style={messageStyles.time}>
          {time}
          {isOwn && <span>✓</span>}
        </div>
        {reactions && (
          <div style={messageStyles.reactions}>
            {reactions.map((reaction, index) => (
              <span key={index}>{reaction}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
