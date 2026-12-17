"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ShieldCheck,
  Users,
  ScanFace,
  LogOut,
  ArrowLeft,
  Calendar,
} from "lucide-react";

export default function AdminPage() {
  const router = useRouter();
  const [data, setData] = useState({
    stats: { totalUsers: 0, totalScans: 0 },
    users: [],
    analyses: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadAdminData = async () => {
      try {
        const res = await fetch("/api/admin/overview");
        if (res.status === 401) {
          router.push("/login");
          return;
        }
        const json = await res.json();
        if (!res.ok) {
          setError(json.error || "Access denied.");
          setLoading(false);
          return;
        }
        setData(json);
      } catch {
        setError("Network error. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    loadAdminData();
  }, [router]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Header */}
      <header className="h-16 border-b border-zinc-800 bg-zinc-900/60 backdrop-blur px-4 md:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <h1 className="text-base md:text-lg font-bold text-white leading-none">
              Skin<span className="text-emerald-400">AI</span> Admin
            </h1>
            <p className="text-[11px] text-zinc-400 mt-0.5">
              Users & Scan Management
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/dashboard"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs text-zinc-200 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            User Dashboard
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-zinc-800 hover:bg-red-500/15 hover:text-red-400 text-xs text-zinc-200 transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            Logout
          </button>
        </div>
      </header>

      <main className="p-4 md:p-8 max-w-6xl mx-auto space-y-6">
        {loading ? (
          <div className="text-center text-sm text-zinc-400 py-16">
            Loading admin dashboard...
          </div>
        ) : error ? (
          <div className="p-6 rounded-2xl bg-red-500/10 border border-red-500/30 text-center space-y-3">
            <p className="text-sm text-red-400 font-medium">{error}</p>
            <p className="text-xs text-zinc-400">
              To access this page, set your user&apos;s <code>role</code> to{" "}
              <code>&quot;admin&quot;</code> in MongoDB.
            </p>
            <Link
              href="/dashboard"
              className="inline-flex px-4 py-2 rounded-xl bg-emerald-500 text-zinc-950 text-xs font-semibold"
            >
              Back to Dashboard
            </Link>
          </div>
        ) : (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/15 flex items-center justify-center text-emerald-400">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-zinc-400">Total Registered Users</p>
                  <p className="text-2xl font-bold text-white">
                    {data.stats.totalUsers}
                  </p>
                </div>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/15 flex items-center justify-center text-emerald-400">
                  <ScanFace className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-zinc-400">Total Skin Scans</p>
                  <p className="text-2xl font-bold text-white">
                    {data.stats.totalScans}
                  </p>
                </div>
              </div>
            </div>

            {/* Users Table */}
            <section className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
              <div className="p-5 border-b border-zinc-800">
                <h2 className="text-base font-semibold text-white">
                  Registered Users
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-zinc-950/60 text-zinc-400 text-xs uppercase">
                    <tr>
                      <th className="px-5 py-3">Name</th>
                      <th className="px-5 py-3">Email</th>
                      <th className="px-5 py-3">Role</th>
                      <th className="px-5 py-3">Joined</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800">
                    {data.users.map((u) => (
                      <tr key={u._id} className="hover:bg-zinc-800/40">
                        <td className="px-5 py-3 font-medium text-white">
                          {u.name}
                        </td>
                        <td className="px-5 py-3 text-zinc-300">{u.email}</td>
                        <td className="px-5 py-3">
                          <span
                            className={`text-[11px] px-2.5 py-0.5 rounded-full font-medium ${
                              u.role === "admin"
                                ? "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                                : "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                            }`}
                          >
                            {u.role}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-zinc-400 text-xs">
                          {new Date(u.createdAt).toLocaleDateString("en-PK")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Recent Scans */}
            <section className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
              <div className="p-5 border-b border-zinc-800">
                <h2 className="text-base font-semibold text-white">
                  Recent Skin Scans
                </h2>
              </div>
              <div className="divide-y divide-zinc-800">
                {data.analyses.length === 0 ? (
                  <p className="p-6 text-sm text-zinc-400 text-center">
                    No scans recorded yet.
                  </p>
                ) : (
                  data.analyses.map((scan) => (
                    <div
                      key={scan._id}
                      className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={scan.imageUrl}
                          alt={scan.dayLabel}
                          className="w-12 h-12 rounded-lg object-cover border border-zinc-700"
                        />
                        <div>
                          <p className="text-sm font-medium text-white">
                            {scan.userId?.name || "Unknown User"}{" "}
                            <span className="text-xs text-emerald-400 font-normal">
                              • {scan.dayLabel}
                            </span>
                          </p>
                          <p className="text-xs text-zinc-400">{scan.summary}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date(scan.createdAt).toLocaleDateString("en-PK")}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}