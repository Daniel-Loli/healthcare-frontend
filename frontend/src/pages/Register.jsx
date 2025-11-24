import { useState } from "react";
import { useAuthStore } from "../store/authStore";

export default function Register() {
  const register = useAuthStore((s) => s.register);
  const [state, setState] = useState({
    name: "",
    email: "",
    password: "",
  });

  const submit = async (e) => {
    e.preventDefault();
    await register(state.name, state.email, state.password);
    alert("Usuario registrado. Ahora inicia sesión.");
    window.location.href = "/";
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={submit} className="bg-white shadow p-6 w-96 space-y-4">
        <h1 className="text-xl font-bold">Crear cuenta</h1>

        <input
          className="w-full p-2 border"
          placeholder="Nombre"
          onChange={(e) => setState({ ...state, name: e.target.value })}
        />

        <input
          className="w-full p-2 border"
          placeholder="Correo"
          onChange={(e) => setState({ ...state, email: e.target.value })}
        />

        <input
          className="w-full p-2 border"
          type="password"
          placeholder="Contraseña"
          onChange={(e) => setState({ ...state, password: e.target.value })}
        />

        <button className="bg-green-600 text-white w-full p-2 rounded">
          Registrarme
        </button>
      </form>
    </div>
  );
}
