import { useState } from "react";
import { useAuthStore } from "../store/authStore";
import { Link } from "react-router-dom";
import logo from "../assets/logo.jpg";
export default function Login() {
  const login = useAuthStore((s) => s.login);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    await login(email, password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#eef2f7]">
      <div className="bg-white p-10 rounded-xl shadow-lg w-96">
        <div className="flex flex-col items-center mb-6">
          <img
            src={logo}
            alt="logo"
            className="w-48 h-32 mb-2"
          />
          <h1 className="text-2xl font-semibold">HealthCare Chatbot</h1>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 border rounded-lg bg-gray-50"
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Contraseña"
            className="w-full p-3 border rounded-lg bg-gray-50"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="w-full bg-[#0077b6] text-white py-3 rounded-lg hover:bg-[#00629b] transition">
            Iniciar Sesión
          </button>
        </form>

        <p className="text-center text-sm mt-4">
          ¿No tienes cuenta?{" "}
          <Link className="text-blue-600 font-semibold" to="/register">
            Regístrate
          </Link>
        </p>
      </div>
    </div>
  );
}
