"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Cpu, Sparkles } from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello, I am Jarvis. How can I assist you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("http://localhost:8000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: userMessage.content }),
      });

      if (!res.ok) throw new Error("Failed to fetch");

      const data = await res.json();
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.response,
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "I apologize, but I encountered an error connecting to my neural network.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500/30">
      {/* Header */}
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-800 bg-slate-950/80 p-4 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-cyan-500/10 ring-1 ring-cyan-500/50">
            <Cpu className="h-6 w-6 text-cyan-400" />
            <div className="absolute inset-0 animate-pulse rounded-full bg-cyan-400/20 blur-md"></div>
          </div>
          <h1 className="text-xl font-semibold tracking-wide text-slate-100">
            JARVIS <span className="text-xs font-normal text-slate-500">v1.0</span>
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            </span>
            Online
          </span>
        </div>
      </header>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 pb-32">
        <div className="mx-auto max-w-3xl space-y-6">
          {messages.map((m) => (
            <div
              key={m.id}
              className={twMerge(
                "flex gap-4",
                m.role === "user" ? "flex-row-reverse" : "flex-row"
              )}
            >
              {/* Avatar */}
              <div className={twMerge(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full ring-1",
                 m.role === "assistant" 
                  ? "bg-cyan-950 ring-cyan-500/30 text-cyan-400" 
                  : "bg-slate-800 ring-slate-600/30 text-slate-400"
              )}>
                {m.role === "assistant" ? <Bot size={18} /> : <User size={18} />}
              </div>

              {/* Message Bubble */}
              <div
                className={twMerge(
                  "relative max-w-[80%] rounded-2xl px-5 py-3 text-sm leading-relaxed shadow-sm",
                  m.role === "assistant"
                    ? "bg-slate-900 border border-slate-800 text-slate-200"
                    : "bg-gradient-to-br from-cyan-600 to-blue-600 text-white shadow-cyan-900/20"
                )}
              >
                {m.content}
                {m.role === "assistant" && (
                   <div className="absolute -bottom-5 left-0 text-[10px] text-slate-600 flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                      <Sparkles size={10} /> AI Generated
                   </div>
                )}
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex gap-4">
               <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyan-950 ring-1 ring-cyan-500/30 text-cyan-400">
                  <Bot size={18} />
               </div>
               <div className="flex items-center gap-1 mt-2">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-500 [animation-delay:-0.3s]"></span>
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-500 [animation-delay:-0.15s]"></span>
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-500"></span>
               </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="fixed bottom-0 left-0 right-0 border-t border-slate-800 bg-slate-950/80 p-4 backdrop-blur-lg">
        <div className="mx-auto max-w-3xl">
          <form onSubmit={handleSubmit} className="relative flex items-center gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your command..."
              className="flex-1 rounded-full border border-slate-800 bg-slate-900 px-6 py-3.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-500/50 focus:outline-none focus:ring-4 focus:ring-cyan-500/10 transition-all shadow-inner shadow-black/50"
              autoFocus
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="group flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20 transition-all hover:scale-105 hover:shadow-cyan-500/40 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send size={20} className="ml-0.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
          </form>
          <div className="mt-2 text-center text-[10px] text-slate-600">
            Powered by Ollama & Pinecone • Local Secure Environment
          </div>
        </div>
      </div>
    </main>
  );
}
