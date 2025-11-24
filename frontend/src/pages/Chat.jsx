import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useChatStore } from "../store/chatStore";
import { useAuthStore } from "../store/authStore";
import TypingLoader from "../components/TypingLoader";

export default function Chat() {
  const { id } = useParams();
  const navigate = useNavigate();
  const messagesEndRef = useRef(null);

  const {
    messages,
    conversations,
    fetchMessages,
    fetchConversations,
    sendMessage,
    startConversation,
    updateConversationTitle,
    loading,
  } = useChatStore();

  const logout = useAuthStore((s) => s.logout);
  const fullName = useAuthStore((s) => s.userName);
  
  const firstName = fullName?.split(" ")[0] || "Usuario";
  const displayName = `Dr. ${firstName}`; 

  const [input, setInput] = useState("");

  // Cargar datos al cambiar de ID
  useEffect(() => {
    fetchMessages(id);
    fetchConversations();
  }, [id]);

  // Scroll automático al fondo
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim()) return;
    await sendMessage(id, input);
    setInput("");
    fetchMessages(id);
    fetchConversations();
  };

  const handleNewChat = async () => {
    const newId = await startConversation("Nueva consulta");
    navigate(`/chat/${newId}`);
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
                className={`group relative flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all ${
                  c.id == id 
                    ? "bg-[#1b2e4b] border-l-4 border-blue-500 text-white" 
                    : "text-gray-300 hover:bg-[#15263a] hover:text-white"
                }`}
                onClick={() => navigate(`/chat/${c.id}`)}
              >
                <span className="truncate text-sm flex-1 pr-6">{c.title}</span>
                <button
                  className="absolute right-2 opacity-0 group-hover:opacity-100 p-1 hover:text-blue-400 transition-opacity"
                  onClick={(e) => {
                    e.stopPropagation();
                    const newTitle = prompt("Renombrar conversación:", c.title);
                    if (newTitle && newTitle.trim()) {
                      updateConversationTitle(c.id, newTitle.trim());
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

        <div className="p-4 bg-[#0a1622] border-t border-gray-800 flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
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

      {/* --- PANEL PRINCIPAL --- */}
      <div className="flex-1 flex flex-col h-full relative">
        
        {/* Título Superior */}
        <div className="bg-white px-8 py-5 border-b border-gray-200 shadow-sm z-10 flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-800">
             {id ? "Nueva Consulta" : "Bienvenido"}
            </h2>
        </div>

        {/* Área de Mensajes */}
        <div className="flex-1 overflow-y-auto p-6 bg-[#f8f9fa] custom-scrollbar">
          
          {/* ESTADO VACÍO */}
          {!loading && messages.length === 0 && (
             <div className="h-full flex flex-col items-center justify-center opacity-40">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={0.5} stroke="currentColor" className="w-48 h-48 text-gray-300">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                </svg>
             </div>
          )}

          <div className="max-w-4xl mx-auto space-y-6">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex w-full ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl p-4 shadow-sm text-[15px] leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-[#007bff] text-white rounded-br-none"
                      : "bg-white text-gray-800 border border-gray-100 rounded-bl-none"
                  }`}
                >
                  {msg.content}

                  {/* FUENTES */}
                  {msg.sender === "assistant" && msg.sources && msg.sources.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-gray-100">
                      <div className="bg-[#f1f3f5] rounded-lg p-3 border border-gray-200">
                        <h4 className="font-bold text-gray-700 text-xs uppercase mb-2 flex items-center gap-2">
                           📚 Fuentes Oficiales Utilizadas:
                        </h4>
                        <div className="space-y-2">
                          {msg.sources.map((s, i) => (
                            <div key={i} className="flex items-start gap-2 text-sm text-blue-600 hover:underline cursor-pointer">
                                <span>📄</span>
                                <span>Documento: {s.doc_name} <span className="text-gray-500 no-underline text-xs">(Pág {s.page || "1"})</span></span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {loading && (
               <div className="flex justify-start w-full">
                  <div className="bg-white p-4 rounded-2xl rounded-bl-none shadow-sm border border-gray-100">
                    <TypingLoader />
                  </div>
               </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* INPUT AREA */}
        <div className="bg-white p-4 border-t border-gray-200">
          <div className="max-w-4xl mx-auto relative">
            <input
              className="w-full bg-white border border-gray-300 text-gray-700 rounded-lg pl-4 pr-14 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm placeholder-gray-400"
              placeholder="Escribe tu síntoma o duda médica aquí..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleSend();
                }
              }}
            />
            
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className={`absolute right-2 top-1/2 transform -translate-y-1/2 p-2 rounded-md transition-colors ${
                  input.trim() 
                  ? "bg-[#007bff] hover:bg-[#0069d9] text-white" 
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
              </svg>
            </button>
          </div>
          <div className="text-center mt-2">
            <p className="text-xs text-gray-400">HealthCare RAG Chatbot puede cometer errores. Verifica la información.</p>
          </div>
        </div>

      </div>
    </div>
  );
}