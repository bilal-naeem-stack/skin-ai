import Link from "next/link";
import {
  ScanFace,
  Sparkles,
  TrendingUp,
  MessageSquare,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      {/* Navbar */}
      <header className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center">
              <ScanFace className="w-5 h-5 text-emerald-400" />
            </div>
            <span className="text-lg font-bold text-white tracking-tight">
              Skin<span className="text-emerald-400">AI</span>
            </span>
          </Link>

          <nav className="flex items-center gap-3">
            <Link
              href="/login"
              className="px-4 py-2 rounded-xl text-sm font-medium text-zinc-300 hover:text-white transition"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-sm font-semibold transition"
            >
              Get Started
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="max-w-6xl mx-auto px-4 md:px-8 py-16 md:py-24 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            AI-Powered Skin Analysis & Care Tracker
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight max-w-3xl mx-auto leading-tight">
            Understand Your Skin with{" "}
            <span className="text-emerald-400">Smart AI Detection</span>
          </h1>

          <p className="text-zinc-400 text-sm md:text-base max-w-2xl mx-auto mt-5 leading-relaxed">
            Upload a facial photo to detect visible concerns like acne, blackheads,
            and redness. Get personalized skincare recommendations, track progress
            across Day 1, Day 5, and Day 10, and chat with your AI skincare assistant.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
            <Link
              href="/register"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-sm font-semibold transition"
            >
              Start Free Scan
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/login"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-sm font-medium transition"
            >
              Login to Dashboard
            </Link>
          </div>
        </section>

        {/* Features Grid */}
        <section className="max-w-6xl mx-auto px-4 md:px-8 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6">
              <div className="w-11 h-11 rounded-xl bg-emerald-500/15 flex items-center justify-center text-emerald-400 mb-4">
                <ScanFace className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-white">
                Instant Skin Detection
              </h3>
              <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                Upload a front-facing photo to identify skin concerns with clear
                confidence percentages and tailored product suggestions.
              </p>
            </div>

            <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6">
              <div className="w-11 h-11 rounded-xl bg-emerald-500/15 flex items-center justify-center text-emerald-400 mb-4">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-white">
                Day 1 → 5 → 10 Tracking
              </h3>
              <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                Save your scans in your personal history and filter by tracking
                days to monitor how your skin improves over time.
              </p>
            </div>

            <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6">
              <div className="w-11 h-11 rounded-xl bg-emerald-500/15 flex items-center justify-center text-emerald-400 mb-4">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-white">
                AI Skincare Assistant
              </h3>
              <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                Ask questions about acne, blackheads, redness, dark spots, or
                daily morning and night routines anytime.
              </p>
            </div>
          </div>

          {/* How It Works Bar */}
          <div className="mt-10 bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                Simple 3-Step Workflow
              </div>
              <h2 className="text-xl font-bold text-white">
                Ready to analyze your skin?
              </h2>
              <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-xs text-zinc-300">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  1. Create an account
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  2. Upload a clear selfie
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  3. Track your routine
                </span>
              </div>
            </div>

            <Link
              href="/register"
              className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-sm font-semibold transition"
            >
              Create Account
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-6 text-center text-xs text-zinc-500">
        SkinAI © 2026 — For general skincare guidance only, not medical diagnosis.
      </footer>
    </div>
  );
}