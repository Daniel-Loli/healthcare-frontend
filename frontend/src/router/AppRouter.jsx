import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Conversations from "../pages/Conversations";
import Chat from "../pages/Chat";
import { useAuthStore } from "../store/authStore";

export default function AppRouter() {
  const isAuth = useAuthStore((s) => s.isAuth);

  return (
    <BrowserRouter>
      <Routes>
        {!isAuth ? (
          <>
            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </>
        ) : (
          <>
            <Route path="/" element={<Conversations />} />
            <Route path="/chat/:id" element={<Chat />} />
          </>
        )}
      </Routes>
    </BrowserRouter>
  );
}
