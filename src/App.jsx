import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import HomePage from "./pages/HomePage";
import ChatPage from "./pages/ChatPage";
import MemberList from "./components/MemberList/MemberList";
import Profile from "./pages/Profile";
import Setting from "./pages/Setting";
import ChatBox from "./components/ChatBox/ChatBox";
// import Profile from "./components/Profile/Profile";
// import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public route */}
        <Route path="/login" element={<HomePage />} />

        {/* Protected chat routes */}
        <Route
          path="/"
          element={
            // <ProtectedRoute>
            <ChatPage />
            // </ProtectedRoute>
          }
        >
          <Route index element={<MemberList />} />

          <Route path="profile" element={<Profile />} />
          <Route path="chat" element={<ChatBox />} />
          <Route path="setting" element={<Setting />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
