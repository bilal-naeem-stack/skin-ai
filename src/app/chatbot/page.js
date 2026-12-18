"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  ScanFace,
  History,
  MessageSquare,
  Pencil,
  LogOut,
  Send,
  Sparkles,
  User,
  Menu,
  X,
} from "lucide-react";

export default function ChatbotPage() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState(null);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi! I'm your SkinAI Assistant. Ask me about acne, blackheads, redness, dark spots, or your daily skincare routine.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    // 1. Pehle browser cache se foran user show karein (0ms loading)
    const cached = localStorage.getItem("skinai_user");
    if (cached) {
      try {
        setUser(JSON.parse(cached));
      } catch {}
    }

    // 2. Background mein silently server se verify/update karein
    const fetchUser = async () => {
      try {
        const res = await fetch("/api/auth/me");
        if (!res.ok) {
          localStorage.removeItem("skinai_user");
          router.push("/login");
          return;
        }
        const data = await res.json();
        setUser(data.user);
        localStorage.setItem("skinai_user", JSON.stringify(data.user));
      } catch {
        router.push("/login");
      }
    };
    fetchUser();
  }, [router]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (textToSend) => {
    const cleanText = (textToSend ?? input).trim();
    if (!cleanText || loading) return;

    setMessages((prev) => [...prev, { sender: "user", text: cleanText }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: cleanText }),
      });

      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: res.ok
            ? data.reply
            : data.error || "Sorry, I couldn't respond right now.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Network error. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  const handleLogout = async () => {
    localStorage.removeItem("skinai_user");
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  };

  const quickPrompts = [
    "How to reduce acne?",
    "Best routine for blackheads?",
    "How to calm redness?",
    "Give me a morning & night routine",
  ];

  const navItems = [
    { name: "Skin Analysis", href: "/dashboard", icon: ScanFace },
    { name: "Scan History", href: "/history", icon: History },
    { name: "AI Assistant", href: "/chatbot", icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:flex-col w-64 bg-zinc-900/90 border-r border-zinc-800 p-5 justify-between">
        <div>
          <Link
            href="/"
            title="Back to Home"
            className="flex items-center gap-2.5 px-2 mb-8 group"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center group-hover:bg-emerald-500/25 transition">
              <ScanFace className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white leading-none group-hover:text-emerald-400 transition">
                Skin<span className="text-emerald-400">AI</span>
              </h1>
              <p className="text-[11px] text-zinc-400 mt-0.5">
                ← Back to Home
              </p>
            </div>
          </Link>

          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                      : "text-zinc-400 hover:bg-zinc-800/70 hover:text-zinc-100"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 border-t border-zinc-800 space-y-3">
          {user && (
            <Link
              href="/profile"
              title="Edit Profile"
              className="flex items-center gap-3 p-2 rounded-xl hover:bg-zinc-800/80 transition group"
            >
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-9 h-9 rounded-full object-cover border border-emerald-500/40 shrink-0"
                />
              ) : (
                <div className="w-9 h-9 rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400 text-xs font-bold shrink-0">
                  {user.name?.charAt(0).toUpperCase() || "U"}
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-white truncate group-hover:text-emerald-400 transition">
                  {user.name}
                </p>
                <p className="text-xs text-zinc-400 truncate">{user.email}</p>
              </div>
              <Pencil className="w-3.5 h-3.5 text-zinc-500 group-hover:text-emerald-400 shrink-0 transition" />
            </Link>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-zinc-800 hover:bg-red-500/15 hover:text-red-400 hover:border-red-500/30 border border-zinc-700 text-sm text-zinc-300 transition"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-black/60"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-64 max-w-[80%] bg-zinc-900 border-r border-zinc-800 p-5 flex flex-col justify-between z-10">
            <div>
              <div className="flex items-center justify-between mb-8">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 group"
                >
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center">
                    <ScanFace className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <h1 className="text-base font-bold text-white leading-none group-hover:text-emerald-400 transition">
                      Skin<span className="text-emerald-400">AI</span>
                    </h1>
                    <p className="text-[10px] text-zinc-400 mt-0.5">
                      ← Back to Home
                    </p>
                  </div>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-zinc-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="space-y-1.5">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                        isActive
                          ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                          : "text-zinc-400 hover:bg-zinc-800"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {item.name}
                    </Link>
                  );
                })}
              </nav>
            </div>
            <div className="pt-4 border-t border-zinc-800 space-y-3">
              {user && (
                <Link
                  href="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 p-2 rounded-xl hover:bg-zinc-800/80 transition"
                >
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-9 h-9 rounded-full object-cover border border-emerald-500/40 shrink-0"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400 text-xs font-bold shrink-0">
                      {user.name?.charAt(0).toUpperCase() || "U"}
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-white truncate">
                      {user.name}
                    </p>
                    <p className="text-xs text-zinc-400 truncate">{user.email}</p>
                  </div>
                  <Pencil className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                </Link>
              )}
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-zinc-800 text-sm text-zinc-300"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Chat Container */}
      <div className="flex-1 flex flex-col h-screen min-w-0">
        <header className="h-16 shrink-0 border-b border-zinc-800 bg-zinc-900/50 backdrop-blur px-4 md:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 rounded-lg bg-zinc-800 text-zinc-300"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h2 className="text-base md:text-lg font-semibold text-white">
                AI Skincare Assistant
              </h2>
              <p className="text-xs text-zinc-400 hidden sm:block">
                General skincare guidance — not a substitute for professional medical diagnosis.
              </p>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8 max-w-4xl w-full mx-auto space-y-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-3 ${
                msg.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {msg.sender === "bot" && (
                <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                </div>
              )}

              <div
                className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm whitespace-pre-line leading-relaxed ${
                  msg.sender === "user"
                    ? "bg-emerald-500 text-zinc-950 font-medium rounded-tr-sm"
                    : "bg-zinc-900 border border-zinc-800 text-zinc-200 rounded-tl-sm"
                }`}
              >
                {msg.text}
              </div>

              {msg.sender === "user" && (
                <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center shrink-0">
                  <User className="w-4 h-4 text-zinc-300" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-3 text-xs text-zinc-400">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
              </div>
              Thinking...
            </div>
          )}
          <div ref={bottomRef} />
        </main>

        <footer className="shrink-0 border-t border-zinc-800 bg-zinc-900/40 p-4">
          <div className="max-w-4xl mx-auto space-y-3">
            <div className="flex flex-wrap gap-2">
              {quickPrompts.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="text-xs px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-700 hover:border-emerald-400 text-zinc-300 hover:text-emerald-300 transition"
                >
                  {q}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about acne, blackheads, redness, dark spots..."
                className="flex-1 px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-sm text-white focus:outline-none focus:border-emerald-400"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold transition disabled:opacity-50 flex items-center gap-1.5 text-sm"
              >
                <Send className="w-4 h-4" />
                Send
              </button>
            </form>
          </div>
        </footer>
      </div>
    </div>
  );
}