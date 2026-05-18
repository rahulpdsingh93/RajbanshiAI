import { useState, useEffect } from 'react';
import { ChatMessage, getAllMessages, saveMessage } from '../lib/db';

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadMessages = async () => {
      const saved = await getAllMessages();
      setMessages(saved.sort((a, b) => a.timestamp - b.timestamp));
    };
    loadMessages();
  }, []);

  const sendMessage = async (content: string) => {
    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      timestamp: Date.now(),
      syncStatus: 'pending'
    };

    setMessages(prev => [...prev, userMsg]);
    await saveMessage(userMsg);

    setLoading(true);
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: content,
          history: messages.map(m => ({ role: m.role === 'user' ? 'user' : 'model', parts: [{ text: m.content }] })),
          systemInstruction: "You are RajbanshiAI, a helpful agent. You speak Rajbanshi, Nepali, Hindi, Bengali, and English. You are an expert in Rajbanshi culture."
        })
      });

      const data = await response.json();
      
      const aiMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'model',
        content: data.text,
        timestamp: Date.now(),
        syncStatus: 'synced'
      };

      setMessages(prev => [...prev, aiMsg]);
      await saveMessage(aiMsg);
      
      // Mark user message as synced
      userMsg.syncStatus = 'synced';
      await saveMessage(userMsg);
    } catch (error) {
      console.error("AI fetch failed:", error);
      // Offline mode: possibly show a notification that response will come later or just stay silent
      const offlineMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'model',
        content: "I'm currently offline, but I've saved your request. I'll get back to you once internet is restored!",
        timestamp: Date.now(),
        syncStatus: 'pending'
      };
      setMessages(prev => [...prev, offlineMsg]);
    } finally {
      setLoading(false);
    }
  };

  return { messages, sendMessage, loading };
}
