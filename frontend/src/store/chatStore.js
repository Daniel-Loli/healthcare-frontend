import { create } from "zustand";
import api from "../api/axiosClient";

export const useChatStore = create((set) => ({
  conversations: [],
  messages: [],
  loading: false,

  fetchConversations: async () => {
    const res = await api.get("/conversations");
    set({ conversations: res.data });
  },
  updateConversationTitle: async (id, title) => {
    const res = await api.put(`/conversations/${id}/title`, { title });
    return res.data;
  },

  startConversation: async (title) => {
    const res = await api.post("/chat/start", { title });
    return res.data.conversation_id;
  },

  fetchMessages: async (conversationId) => {
    const res = await api.get(`/conversations/${conversationId}/messages`);
    set({ messages: res.data });
  },

  sendMessage: async (conversationId, question) => {
    set({ loading: true }); 

    const res = await api.post("/chat/ask", {
      conversation_id: conversationId,
      question,
    });

    set({ loading: false }); 
    return res.data;
  },
}));
