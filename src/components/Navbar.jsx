"use client";

import { useState } from "react";
import Link from "next/link";
import { ScanFace, ChevronDown, MoreVertical, X } from "lucide-react";

const menuData = {
  "SKIN CONCERNS": [
    { label: "Acne & Breakouts", href: "/dashboard" },
    { label: "Blackheads & Whiteheads", href: "/dashboard" },
    { label: "Redness & Sensitivity", href: "/dashboard" },
    { label: "Dark Spots & Tone", href: "/dashboard" },
  ],
  TOOLS: [
    { label: "AI Skin Analysis", href: "/dashboard" },
    { label: "Scan History (Day 1–10)", href: "/history" },
    { label: "AI Skincare Assistant", href: "/chatbot" },
  ],
};

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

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

        {/* Desktop Nav Buttons with Mega Menu */}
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

        {/* Desktop Auth Buttons */}
        <div className="hidden md:flex items-center gap-2.5">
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

        {/* Mobile 3-Dot Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
          className="md:hidden p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-200 hover:text-emerald-400 transition"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <MoreVertical className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Desktop Full-Width Dropdown Panel (Mega Menu) */}
      {openMenu && (
        <div className="hidden md:block absolute left-0 right-0 top-16 bg-zinc-900 border-b border-zinc-800 shadow-2xl">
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

      {/* Mobile Dropdown Nav (Opens on 3-Dot Click) */}
      {mobileOpen && (
        <div className="md:hidden border-t border-zinc-800 bg-zinc-900 px-4 py-5 space-y-5 shadow-2xl">
          {Object.keys(menuData).map((title) => (
            <div key={title} className="space-y-2">
              <p className="text-[11px] font-semibold tracking-wider text-emerald-400 uppercase px-2">
                {title}
              </p>
              <div className="space-y-1">
                {menuData[title].map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2 rounded-xl text-sm text-zinc-200 hover:bg-zinc-800 hover:text-emerald-400 transition"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}

          <div className="pt-3 border-t border-zinc-800 flex flex-col gap-2">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="w-full text-center px-4 py-2.5 rounded-xl bg-zinc-800 text-sm font-medium text-white"
            >
              Login
            </Link>
            <Link
              href="/register"
              onClick={() => setMobileOpen(false)}
              className="w-full text-center px-4 py-2.5 rounded-xl bg-emerald-500 text-zinc-950 text-sm font-semibold"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}