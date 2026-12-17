"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ScanFace,
  History,
  MessageSquare,
  Pencil,
  LogOut,
  Camera,
  Save,
  CheckCircle2,
  AlertCircle,
  Menu,
  X,
  Lock,
} from "lucide-react";

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [avatar, setAvatar] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("/api/auth/me");
        if (!res.ok) {
          router.push("/login");
          return;
        }
        const data = await res.json();
        setUser(data.user);
        setName(data.user.name || "");
        setEmail(data.user.email || "");
        setAvatar(data.user.avatar || "");
      } catch {
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [router]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file (JPG, PNG, WEBP).");
      return;
    }

    setError("");
    const reader = new FileReader();
    reader.onloadend = () => {
      setAvatar(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setSaving(true);

    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, avatar }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to update profile.");
        setSaving(false);
        return;
      }

      setUser(data.user);
      setMessage("Profile updated successfully!");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  };

  const navItems = [
    { name: "Skin Analysis", href: "/dashboard", icon: ScanFace, active: false },
    { name: "Scan History", href: "/history", icon: History, active: false },
    { name: "AI Assistant", href: "/chatbot", icon: MessageSquare, active: false },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:flex-col w-64 bg-zinc-900/90 border-r border-zinc-800 p-5 justify-between">
        <div>
          <div className="flex items-center gap-2.5 px-2 mb-8">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center">
              <ScanFace className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white leading-none">
                Skin<span className="text-emerald-400">AI</span>
              </h1>
              <p className="text-[11px] text-zinc-400 mt-0.5">
                Analysis Platform
              </p>
            </div>
          </div>

          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    item.active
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
              className="flex items-center gap-3 p-2 rounded-xl bg-zinc-800/80 border border-emerald-500/30 transition"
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
                <p className="text-sm font-semibold text-emerald-400 truncate">
                  {user.name}
                </p>
                <p className="text-xs text-zinc-400 truncate">{user.email}</p>
              </div>
              <Pencil className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            </Link>
          )}
          <button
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
                <span className="text-lg font-bold text-white">
                  Skin<span className="text-emerald-400">AI</span>
                </span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-zinc-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="space-y-1.5">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                        item.active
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
                  className="flex items-center gap-3 p-2 rounded-xl bg-zinc-800/80 border border-emerald-500/30"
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
                    <p className="text-sm font-semibold text-emerald-400 truncate">
                      {user.name}
                    </p>
                    <p className="text-xs text-zinc-400 truncate">{user.email}</p>
                  </div>
                  <Pencil className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                </Link>
              )}
              <button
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
        <header className="h-16 border-b border-zinc-800 bg-zinc-900/50 backdrop-blur px-4 md:px-8 flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden p-2 rounded-lg bg-zinc-800 text-zinc-300"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-base md:text-lg font-semibold text-white">
              Profile Settings
            </h2>
            <p className="text-xs text-zinc-400 hidden sm:block">
              Update your display name and profile picture.
            </p>
          </div>
        </header>

        <main className="p-4 md:p-8 max-w-2xl w-full mx-auto">
          {loading ? (
            <div className="text-center text-sm text-zinc-400 py-16">
              Loading profile...
            </div>
          ) : (
            <form
              onSubmit={handleSave}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 md:p-8 space-y-6"
            >
              {/* Avatar Upload */}
              <div className="flex flex-col sm:flex-row items-center gap-5 pb-6 border-b border-zinc-800">
                <div className="relative">
                  {avatar ? (
                    <img
                      src={avatar}
                      alt="Profile Picture"
                      className="w-24 h-24 rounded-full object-cover border-2 border-emerald-500/50"
                    />
                  ) : (
                    <div className="w-24 h-24 rounded-full bg-emerald-500/15 border-2 border-emerald-500/40 flex items-center justify-center text-emerald-400 text-3xl font-bold">
                      {name?.charAt(0).toUpperCase() || "U"}
                    </div>
                  )}

                  <label
                    className="absolute bottom-0 right-0 p-2 rounded-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 cursor-pointer shadow-lg transition"
                    title="Change profile picture"
                  >
                    <Camera className="w-4 h-4" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="text-center sm:text-left space-y-1">
                  <h3 className="text-base font-semibold text-white">
                    Profile Picture
                  </h3>
                  <p className="text-xs text-zinc-400">
                    JPG, PNG or WEBP supported.
                  </p>
                  {avatar && (
                    <button
                      type="button"
                      onClick={() => setAvatar("")}
                      className="text-xs text-red-400 hover:underline pt-1"
                    >
                      Remove picture
                    </button>
                  )}
                </div>
              </div>

              {/* Alerts */}
              {error && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/40 text-red-400 text-xs">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {error}
                </div>
              )}
              {message && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 text-xs">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  {message}
                </div>
              )}

              {/* Editable Name */}
              <div>
                <label className="block text-sm text-zinc-300 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-sm focus:outline-none focus:border-emerald-400"
                />
              </div>

              {/* Read-Only Email */}
              <div>
                <label className="flex items-center gap-1.5 text-sm text-zinc-400 mb-1.5">
                  Email Address
                  <Lock className="w-3.5 h-3.5 text-zinc-500" />
                </label>
                <input
                  type="email"
                  value={email}
                  disabled
                  readOnly
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-950/70 border border-zinc-800 text-zinc-500 text-sm cursor-not-allowed"
                />
                <p className="text-[11px] text-zinc-500 mt-1.5">
                  Email address cannot be changed.
                </p>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-sm font-semibold transition disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                {saving ? "Saving Changes..." : "Save Changes"}
              </button>
            </form>
          )}
        </main>
      </div>
    </div>
  );
}