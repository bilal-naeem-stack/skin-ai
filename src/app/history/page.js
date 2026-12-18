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
  Trash2,
  Calendar,
  Menu,
  X,
  TrendingUp,
} from "lucide-react";

export default function HistoryPage() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState(null);
  const [analyses, setAnalyses] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // 1. Pehle browser cache se foran user show karein (0ms loading)
    const cached = localStorage.getItem("skinai_user");
    if (cached) {
      try {
        setUser(JSON.parse(cached));
      } catch {}
    }

    // 2. Background mein user verify aur history load karein
    const loadData = async () => {
      try {
        const userRes = await fetch("/api/auth/me");
        if (!userRes.ok) {
          localStorage.removeItem("skinai_user");
          router.push("/login");
          return;
        }
        const userData = await userRes.json();
        setUser(userData.user);
        localStorage.setItem("skinai_user", JSON.stringify(userData.user));

        const histRes = await fetch("/api/history");
        if (histRes.ok) {
          const histData = await histRes.json();
          setAnalyses(histData.analyses || []);
        }
      } catch {
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [router]);

  const handleDelete = async (id) => {
    const res = await fetch(`/api/history?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      setAnalyses((prev) => prev.filter((item) => item._id !== id));
    }
  };

  const handleLogout = async () => {
    localStorage.removeItem("skinai_user");
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  };

  const filteredAnalyses =
    filter === "All"
      ? analyses
      : analyses.filter((item) => item.dayLabel === filter);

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
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-zinc-800 bg-zinc-900/50 backdrop-blur px-4 md:px-8 flex items-center justify-between">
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
                Scan History & Progress
              </h2>
              <p className="text-xs text-zinc-400 hidden sm:block">
                Compare your previous scans across Day 1, Day 5, and Day 10.
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-800 border border-zinc-700 text-zinc-300 text-xs">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
            {analyses.length} Total Scans
          </span>
        </header>

        <main className="p-4 md:p-8 max-w-6xl w-full mx-auto space-y-6">
          <div className="flex flex-wrap gap-2">
            {["All", "General", "Day 1", "Day 5", "Day 10"].map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium border transition ${
                  filter === tab
                    ? "bg-emerald-500 text-zinc-950 border-emerald-400 font-semibold"
                    : "bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-zinc-600"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="text-sm text-zinc-400 py-12 text-center">
              Loading your scan history...
            </div>
          ) : filteredAnalyses.length === 0 ? (
            <div className="border border-dashed border-zinc-800 rounded-2xl p-12 text-center">
              <History className="w-10 h-10 text-zinc-700 mx-auto mb-3" />
              <p className="text-sm text-zinc-300">No scans found</p>
              <p className="text-xs text-zinc-500 mt-1 mb-4">
                Start by uploading a facial photo on the Skin Analysis page.
              </p>
              <Link
                href="/dashboard"
                className="inline-flex px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-xs font-semibold transition"
              >
                Go to Skin Analysis
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredAnalyses.map((item) => (
                <article
                  key={item._id}
                  className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden flex flex-col"
                >
                  <div className="relative h-48 bg-zinc-950">
                    <img
                      src={item.imageUrl}
                      alt={item.dayLabel}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-zinc-950/80 border border-emerald-500/40 text-emerald-400 text-[11px] font-semibold">
                      {item.dayLabel}
                    </span>
                    <button
                      onClick={() => handleDelete(item._id)}
                      title="Delete scan"
                      className="absolute top-3 right-3 p-1.5 rounded-lg bg-zinc-950/80 hover:bg-red-500 text-zinc-300 hover:text-white transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-4 flex-1 flex flex-col gap-3">
                    <div className="flex items-center gap-1.5 text-[11px] text-zinc-400">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(item.createdAt).toLocaleDateString("en-PK", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </div>

                    <p className="text-xs text-zinc-200">{item.summary}</p>

                    <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
                      {item.concerns.map((c, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/20"
                        >
                          {c.type} ({c.confidence}%)
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}