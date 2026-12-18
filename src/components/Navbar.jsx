"use client";

import { useState } from "react";
import Link from "next/link";
import { ScanFace, ChevronDown } from "lucide-react";

const menuData = {
  "SKIN CONCERNS": [
    { label: "Acne & Breakouts", href: "/dashboard" },
    { label: "Blackheads & Whiteheads", href: "/dashboard" },
    { label: "Redness & Sensitivity", href: "/dashboard" },
    { label: "Dark Spots & Tone", href: "/dashboard" },
  ],
  "TOOLS": [
    { label: "AI Skin Analysis", href: "/dashboard" },
    { label: "Scan History (Day 1–10)", href: "/history" },
    { label: "AI Skincare Assistant", href: "/chatbot" },
  ],
};

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(null);

  return (
    <header
      className="relative sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur"
      onMouseLeave={() => setOpenMenu(null)}
    >
      <div className="max-w-6xl mx-auto h-16 px-4 md:px-10 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center">
            <ScanFace className="w-5 h-5 text-emerald-400" />
          </div>
          <span className="text-lg font-bold text-white">
            Skin<span className="text-emerald-400">AI</span>
          </span>
        </Link>

        {/* Nav Buttons with Mega Menu */}
        <nav className="hidden md:flex items-center gap-6">
          {Object.keys(menuData).map((title) => (
            <button
              key={title}
              type="button"
              onClick={() => setOpenMenu(openMenu === title ? null : title)}
              onMouseEnter={() => setOpenMenu(title)}
              className={`flex items-center gap-1 text-xs font-semibold tracking-wide transition ${
                openMenu === title
                  ? "text-emerald-400"
                  : "text-zinc-300 hover:text-white"
              }`}
            >
              {title}
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/login"
            className="px-4 py-2 rounded-xl text-sm text-zinc-300 hover:text-white"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-sm font-semibold"
          >
            Get Started
          </Link>
        </div>
      </div>

      {/* Full-Width Dropdown Panel (Mega Menu) */}
      {openMenu && (
        <div className="absolute left-0 right-0 top-16 bg-zinc-900 border-b border-zinc-800 shadow-2xl">
          <div className="max-w-6xl mx-auto px-4 md:px-10 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            {menuData[openMenu].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpenMenu(null)}
                className="p-3 rounded-xl hover:bg-zinc-800 text-sm text-zinc-200 hover:text-emerald-400 transition"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}