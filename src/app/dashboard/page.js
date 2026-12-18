"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  ScanFace,
  History,
  MessageSquare,
  Pencil,
  LogOut,
  Upload,
  Sparkles,
  Menu,
  X,
  Image as ImageIcon,
  Loader2,
} from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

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

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    setResult(null);
    setSelectedFile(file);

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewUrl(reader.result); // Base64 imageUrl
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!previewUrl) {
      setError("Please select a photo first.");
      return;
    }

    setAnalyzing(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageUrl: previewUrl,
          dayLabel: "General",
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Analysis failed. Please try again.");
        return;
      }
      setResult(data.analysis);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setAnalyzing(false);
    }
  };

  const handleLogout = async () => {
    localStorage.removeItem("skinai_user");
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  };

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

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen min-w-0">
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
                Skin Analysis
              </h2>
              <p className="text-xs text-zinc-400 hidden sm:block">
                Upload a clear facial photo to detect visible skin concerns.
              </p>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8 max-w-4xl w-full mx-auto space-y-6">
          <form
            onSubmit={handleAnalyze}
            className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6 space-y-5"
          >
            <label
              htmlFor="skin-photo"
              className="flex flex-col items-center justify-center border-2 border-dashed border-zinc-700 hover:border-emerald-500/60 rounded-2xl p-8 cursor-pointer transition bg-zinc-950/50"
            >
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="max-h-72 rounded-xl object-contain"
                />
              ) : (
                <div className="flex flex-col items-center text-center space-y-2">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                    <ImageIcon className="w-6 h-6 text-emerald-400" />
                  </div>
                  <p className="text-sm font-medium text-white">
                    Click to upload a face photo
                  </p>
                  <p className="text-xs text-zinc-400">
                    JPG, PNG or WEBP • Good lighting recommended
                  </p>
                </div>
              )}
              <input
                id="skin-photo"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            {error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={analyzing || !selectedFile}
              className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-sm transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {analyzing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4" />
                  Analyze Skin
                </>
              )}
            </button>
          </form>

          {result && (
            <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6 space-y-5">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                <Sparkles className="w-4 h-4" />
                Analysis Result
              </div>

              <p className="text-sm text-zinc-200">{result.summary}</p>

              <div className="flex flex-wrap gap-2">
                {result.concerns?.map((c, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-medium"
                  >
                    {c.type} ({c.confidence}%)
                  </span>
                ))}
              </div>

              {result.recommendations?.length > 0 && (
                <div className="space-y-3 pt-2 border-t border-zinc-800">
                  <h3 className="text-sm font-semibold text-white">
                    Recommended Products
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {result.recommendations.map((rec, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1"
                      >
                        <p className="text-sm font-semibold text-emerald-400">
                          {rec.name}
                        </p>
                        <p className="text-xs text-zinc-400">
                          {rec.category} • {rec.ingredients}
                        </p>
                        <p className="text-xs text-zinc-300 pt-1">
                          {rec.reason}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}