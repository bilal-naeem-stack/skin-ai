import Link from "next/link";
import {
  ScanFace,
  Sparkles,
  Camera,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Activity,
  History,
  MessageSquare,
} from "lucide-react";

export default function HomePage() {
  const steps = [
    {
      num: "Step 1",
      title: "Create your account",
      desc: "Sign up in seconds to keep your skin reports and progress private.",
    },
    {
      num: "Step 2",
      title: "Upload a clear selfie",
      desc: "Take or upload a well-lit front-facing photo from your phone or laptop.",
    },
    {
      num: "Step 3",
      title: "AI scans your skin",
      desc: "SkinAI detects visible concerns like acne, blackheads, and redness.",
    },
    {
      num: "Step 4",
      title: "Get personalized routine",
      desc: "Receive tailored product recommendations and track Day 1 to Day 10 progress.",
    },
  ];

  const metrics = [
    { label: "Acne Clarity", score: 89, top: "18%", left: "8%" },
    { label: "Oil Control", score: 76, top: "24%", right: "6%" },
    { label: "Skin Tone", score: 94, bottom: "26%", left: "6%" },
    { label: "Redness", score: 68, bottom: "16%", right: "8%" },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 h-16 border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur px-4 md:px-10 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center">
            <ScanFace className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white leading-none">
              Skin<span className="text-emerald-400">AI</span>
            </h1>
            <p className="text-[10px] text-zinc-400 mt-0.5">
              Analysis Platform
            </p>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm text-zinc-400">
          <a href="#steps" className="hover:text-white transition">
            How it works
          </a>
          <a href="#features" className="hover:text-white transition">
            Features
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/login"
            className="px-4 py-2 rounded-xl text-sm font-medium text-zinc-300 hover:text-white hover:bg-zinc-900 transition"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-sm font-semibold transition flex items-center gap-1.5"
          >
            Get Started
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl w-full mx-auto px-4 md:px-10 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            AI-Powered Skin Analysis Tool
          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight tracking-tight">
            Personalized Skin Analysis in{" "}
            <span className="text-emerald-400">4 Simple Steps</span>
          </h2>

          <p className="text-zinc-400 text-base md:text-lg leading-relaxed max-w-xl">
            <strong className="text-zinc-200">SkinAI</strong> assesses your skin
            from a single selfie and provides a tailored skincare routine using
            intelligent skin analysis technology.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/dashboard"
              className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-sm transition flex items-center gap-2"
            >
              <Camera className="w-4 h-4" />
              Start Skin Analysis
            </Link>
            <Link
              href="/chatbot"
              className="px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 font-medium text-sm transition flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              Ask AI Assistant
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-2 text-xs text-zinc-400">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Instant results
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Private scan history
            </span>
            <span className="flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-emerald-400" />
              Day 1–10 tracking
            </span>
          </div>
        </div>

        {/* Visual Scan Preview Card */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="relative rounded-3xl border border-zinc-800 bg-zinc-900/80 p-4 overflow-hidden shadow-2xl">
            <div className="relative aspect-[4/5] rounded-2xl border border-zinc-700/60 overflow-hidden bg-zinc-950">
              {/* Demo Face Image */}
              <img
                src="/demo-face.jpeg"
                alt="SkinAI Demo Scan"
                className="w-full h-full object-cover object-top"
              />

              {/* Subtle Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-zinc-950/20" />

              {/* Scanning Line */}
              <div className="absolute inset-x-0 top-1/2 h-0.5 bg-emerald-400 shadow-[0_0_20px_#34d399]" />

              {/* Face Mesh Circle */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-48 h-60 rounded-full border-2 border-dashed border-emerald-400/70" />
              </div>

              {/* Floating Score Badges */}
              {metrics.map((m) => (
                <div
                  key={m.label}
                  style={{
                    top: m.top,
                    bottom: m.bottom,
                    left: m.left,
                    right: m.right,
                  }}
                  className="absolute px-3 py-1.5 rounded-xl bg-zinc-950/85 border border-emerald-500/40 backdrop-blur text-center shadow-lg"
                >
                  <p className="text-sm font-bold text-emerald-400 leading-none">
                    {m.score}
                  </p>
                  <p className="text-[10px] text-zinc-200 mt-0.5">{m.label}</p>
                </div>
              ))}

              {/* Bottom Badge */}
              <div className="absolute bottom-3 inset-x-0 flex justify-center">
                <p className="text-[11px] text-emerald-300 font-medium bg-zinc-950/80 px-3 py-1 rounded-full border border-emerald-500/30 backdrop-blur">
                  AI Face Mesh Ready
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Simple Steps */}
      <section
        id="steps"
        className="border-t border-zinc-800/80 bg-zinc-900/30 py-14 md:py-20"
      >
        <div className="max-w-6xl mx-auto px-4 md:px-10 space-y-10">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              How It Works
            </p>
            <h3 className="text-2xl md:text-3xl font-bold text-white">
              Personalized Skin Analysis in 4 Simple Steps
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s) => (
              <div
                key={s.num}
                className="p-6 rounded-2xl bg-zinc-900/90 border border-zinc-800 hover:border-emerald-500/40 transition space-y-2"
              >
                <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  {s.num}
                </span>
                <h4 className="text-base font-semibold text-white pt-1">
                  {s.title}
                </h4>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-4 md:px-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-zinc-900/70 border border-zinc-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
              <ScanFace className="w-5 h-5 text-emerald-400" />
            </div>
            <h4 className="text-base font-semibold text-white">
              Smart Skin Detection
            </h4>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Upload any facial photo to detect acne, blackheads, redness, and
              receive instant skincare product suggestions.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900/70 border border-zinc-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
              <History className="w-5 h-5 text-emerald-400" />
            </div>
            <h4 className="text-base font-semibold text-white">
              Progress Tracking
            </h4>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Save every scan securely to your history and compare changes
              across Day 1, Day 5, and Day 10.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900/70 border border-zinc-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-emerald-400" />
            </div>
            <h4 className="text-base font-semibold text-white">
              AI Skincare Assistant
            </h4>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Chat anytime for morning and night routines, ingredient tips, and
              general skincare guidance.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-zinc-800 bg-zinc-900/50 py-8 px-4 md:px-10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <div className="flex items-center gap-2">
            <ScanFace className="w-4 h-4 text-emerald-400" />
            <span className="font-semibold text-white">SkinAI</span>
            <span>— AI Skin Analysis Platform</span>
          </div>
          <p className="text-center sm:text-right">
            General skincare guidance only — not a substitute for professional
            medical diagnosis.
          </p>
        </div>
      </footer>
    </div>
  );
}