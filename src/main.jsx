import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ChatMemberProvider } from "./context/ChatMemberContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ChatMemberProvider>
      <App />
    </ChatMemberProvider>
  </StrictMode>
);
