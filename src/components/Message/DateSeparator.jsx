export const DateSeparator = ({ date }) => {
  const dateStyles = {
    container: {
      display: "flex",
      justifyContent: "center",
      margin: "16px 0",
      padding: "0 16px",
    },
    bubble: {
      backgroundColor: "#1f2937",
      color: "#8696a0",
      padding: "6px 12px",
      borderRadius: "12px",
      fontSize: "12px",
      fontWeight: "500",
    },
  };

  return (
    <div style={dateStyles.container}>
      <div style={dateStyles.bubble}>{date}</div>
    </div>
  );
};
