import { useEffect } from "react";
import { useNavigate } from "react-router-dom"; 
import { useChatStore } from "../store/chatStore";
import { useAuthStore } from "../store/authStore";

export default function Conversations() {
  const navigate = useNavigate();
  
  // editar conversaciones desde el store
  const { 
    conversations, 
    fetchConversations, 
    startConversation, 
    updateConversationTitle 
  } = useChatStore();

  const logout = useAuthStore((s) => s.logout);
  const fullName = useAuthStore((s) => s.userName);
  
  // Lógica de nombre "Dr. Usuario"
  const firstName = fullName?.split(" ")[0] || "Usuario";
  const displayName = `Dr. ${firstName}`;

  useEffect(() => {
    fetchConversations();
  }, []);

  const handleNewChat = async () => {
    const id = await startConversation("Nueva consulta");
    navigate(`/chat/${id}`);
  };

  return (
    <div className="h-screen flex bg-[#f5f7fb] font-sans">
      <div className="w-72 bg-[#0d1b2a] text-white flex flex-col shadow-xl z-10">
        <div className="p-5">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-blue-500 p-2 rounded-lg text-white shadow-lg">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="0 0 24 24" 
                fill="currentColor" 
                className="w-6 h-6"
              >
                <path d="M18 10a1 1 0 0 0-1-1h-4V5a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v4H5a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h4v4a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-4h4a1 1 0 0 0 1-1v-2z" />
              </svg>
            </div>
            <h1 className="text-lg font-bold tracking-wide leading-tight">HealthCare<br/><span className="text-blue-400 font-normal">Chatbot</span></h1>
          </div>

          <button
            onClick={handleNewChat}
            className="w-full bg-[#007bff] hover:bg-[#0069d9] text-white py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-md font-medium"
          >
            <span>+</span> Nueva Consulta
          </button>
        </div>

        {/* Lista de Conversaciones */}
        <div className="flex-1 overflow-y-auto px-3 space-y-1 custom-scrollbar">
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-2">
            Historial Reciente
          </h2>

          {conversations.length === 0 ? (
            <p className="text-gray-500 text-sm px-2 italic">Sin historial reciente.</p>
          ) : (
            conversations.map((c) => (
              <div
                key={c.id}
                className="group relative flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all text-gray-300 hover:bg-[#15263a] hover:text-white"
                onClick={() => navigate(`/chat/${c.id}`)}
              >
                <span className="truncate text-sm flex-1 pr-6">{c.title}</span>

                {/* Botón Editar Nombre */}
                <button
                  className="absolute right-2 opacity-0 group-hover:opacity-100 p-1 hover:text-blue-400 transition-opacity"
                  onClick={(e) => {
                    e.stopPropagation();
                    const newTitle = prompt("Renombrar conversación:", c.title);
                    if (newTitle && newTitle.trim()) {
                      updateConversationTitle(c.id, newTitle.trim());
                      fetchConversations(); // Recargamos la lista visualmente
                    }
                  }}
                  title="Editar nombre"
                >
                  ✎
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer Sidebar (Usuario) */}
        <div className="p-4 bg-[#0a1622] border-t border-gray-800 flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
             {/* Avatar */}
            <div className="w-10 h-10 rounded-full bg-white overflow-hidden border-2 border-gray-600 flex-shrink-0">
               <img 
                 src="https://img.freepik.com/free-vector/doctor-character-background_1270-84.jpg" 
                 alt="Avatar" 
                 className="w-full h-full object-cover"
                 onError={(e) => {e.target.onerror = null; e.target.src="https://via.placeholder.com/150"}}
               />
            </div>
            <div className="flex flex-col truncate">
              <span className="text-sm font-medium text-white truncate capitalize">{displayName}</span>
              <span className="text-xs text-gray-400">En línea</span>
            </div>
          </div>

          <button
            onClick={() => {
              logout();
              navigate("/");
            }}
            className="text-gray-400 hover:text-white transition-colors p-2"
            title="Cerrar sesión"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3H6.75A2.25 2.25 0 0 0 4.5 5.25v13.5A2.25 2.25 0 0 0 6.75 21H13.5a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
            </svg>
          </button>
        </div>
      </div>

      {/* --- PANEL PRINCIPAL*/}
      <div className="flex-1 flex flex-col h-full relative">
        
        <div className="bg-white px-8 py-5 border-b border-gray-200 shadow-sm z-10 flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-800">
             Nueva Consulta
            </h2>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center bg-[#f8f9fa]">
            <div className="opacity-40 flex flex-col items-center animate-pulse">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={0.5} stroke="currentColor" className="w-48 h-48 text-gray-300 mb-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                </svg>
                <p className="text-gray-400 text-lg font-medium">Selecciona una consulta o inicia una nueva</p>
            </div>
            
            <div className="w-full max-w-3xl px-6 pb-10 mt-auto opacity-50 pointer-events-none">
                 <div className="w-full h-14 border border-gray-300 rounded-lg bg-white shadow-sm flex items-center px-4">
                    <span className="text-gray-300">Escribe tu síntoma o duda médica aquí...</span>
                 </div>
            </div>
        </div>

      </div>

    </div>
  );
}