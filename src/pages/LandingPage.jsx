import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3, Shield, Zap } from "lucide-react";
import { useFinance } from "../FinanceContext";
import ThemeToggle from "../components/ThemeToggle";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  }),
};

const features = [
  {
    title: "Live cash flow",
    body: "Income, spend, and net position in one view—no spreadsheet gymnastics.",
    icon: BarChart3,
  },
  {
    title: "Built for privacy",
    body: "Demo data stays in your browser. No accounts, no noise.",
    icon: Shield,
  },
  {
    title: "Fast enough to feel",
    body: "Charts and filters stay responsive even on slower machines.",
    icon: Zap,
  },
];

export default function LandingPage() {
  const { theme } = useFinance();
  const dark = theme === "dark";

  return (
    <div
      className={`relative min-h-screen overflow-hidden transition-colors duration-300 ${
        dark ? "bg-[#060610] text-white" : "bg-[#f4f6fb] text-slate-900"
      }`}
    >
      <div className="pointer-events-none fixed inset-0">
        <div
          className="absolute -left-[20%] top-[-10%] h-[520px] w-[520px] rounded-full blur-[100px]"
          style={{
            background: dark
              ? "radial-gradient(circle, rgba(79,70,229,.35), transparent 65%)"
              : "radial-gradient(circle, rgba(99,102,241,.28), transparent 68%)",
          }}
        />
        <div
          className="absolute -right-[15%] top-[20%] h-[480px] w-[480px] rounded-full blur-[110px]"
          style={{
            background: dark
              ? "radial-gradient(circle, rgba(14,165,233,.18), transparent 65%)"
              : "radial-gradient(circle, rgba(14,165,233,.22), transparent 68%)",
          }}
        />
        <div
          className="absolute bottom-[-20%] left-[25%] h-[420px] w-[640px] rounded-full blur-[120px]"
          style={{
            background: dark
              ? "radial-gradient(circle, rgba(124,58,237,.14), transparent 70%)"
              : "radial-gradient(circle, rgba(167,139,250,.2), transparent 70%)",
          }}
        />
        <div
          className={`absolute inset-0 ${dark ? "opacity-[0.035]" : "opacity-[0.04]"}`}
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: "128px",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.45] dark:opacity-[0.06]"
          style={{
            backgroundImage: dark
              ? "linear-gradient(rgba(255,255,255,.45) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.45) 1px, transparent 1px)"
              : "linear-gradient(rgba(15,23,42,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,.07) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
      </div>

      <header className="relative z-20 mx-auto flex max-w-6xl items-center justify-between px-5 py-6 md:px-8">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-sky-500 shadow-lg shadow-indigo-500/25">
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="white" strokeWidth={2}>
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </span>
          <span className="font-syne text-[15px] font-bold tracking-tight">FinFlow</span>
        </Link>
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <Link
            to="/dashboard"
            className="rounded-xl border border-slate-200/90 bg-white/90 px-3 py-2 text-[13px] font-semibold text-slate-700 shadow-sm transition hover:bg-white dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-white/90 dark:hover:bg-white/[0.1]"
          >
            Dashboard
          </Link>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-5 pb-20 pt-6 md:px-8 md:pt-10">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <motion.p
              custom={0}
              initial="hidden"
              animate="show"
              variants={fadeUp}
              className={`mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] ${
                dark
                  ? "border-indigo-500/25 bg-indigo-500/10 text-indigo-200/90"
                  : "border-indigo-200 bg-indigo-50 text-indigo-800"
              }`}
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              Finance workspace
            </motion.p>
            <motion.h1
              custom={1}
              initial="hidden"
              animate="show"
              variants={fadeUp}
              className="font-syne text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.15rem]"
            >
              Money clarity,
              <span className="block bg-gradient-to-r from-indigo-400 via-sky-400 to-violet-400 bg-clip-text text-transparent dark:from-indigo-300 dark:via-sky-300 dark:to-violet-300">
                without the noise.
              </span>
            </motion.h1>
            <motion.p
              custom={2}
              initial="hidden"
              animate="show"
              variants={fadeUp}
              className={`mt-5 max-w-xl text-[15px] leading-relaxed sm:text-base ${
                dark ? "text-slate-300/90" : "text-slate-600"
              }`}
            >
              Track balances, dig through transactions, and skim insights—built as a fast React + Tailwind
              dashboard you can extend without fighting the UI.
            </motion.p>
            <motion.div
              custom={3}
              initial="hidden"
              animate="show"
              variants={fadeUp}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Link to="/dashboard">
                <motion.span
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 text-[14px] font-semibold text-white shadow-xl shadow-indigo-600/30 transition hover:bg-indigo-500"
                >
                  Get started
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </motion.span>
              </Link>
              <a
                href="#features"
                className={`rounded-2xl border px-5 py-3 text-[14px] font-semibold transition ${
                  dark
                    ? "border-white/[0.12] bg-white/[0.04] text-white/85 hover:bg-white/[0.07]"
                    : "border-slate-200 bg-white/80 text-slate-800 hover:bg-white"
                }`}
              >
                Why this exists
              </a>
            </motion.div>
            <motion.dl
              custom={4}
              initial="hidden"
              animate="show"
              variants={fadeUp}
              className="mt-12 grid grid-cols-3 gap-4 border-t border-dashed pt-8 dark:border-white/[0.08] sm:max-w-md border-slate-200/90"
            >
              {[
                ["₹2.4L", "Demo net"],
                ["6 mo", "Trend window"],
                ["4", "Insight cards"],
              ].map(([a, b]) => (
                <div key={b}>
                  <dt className={`text-[10px] font-bold uppercase tracking-widest ${dark ? "text-slate-400" : "text-slate-500"}`}>
                    {b}
                  </dt>
                  <dd className="font-syne mt-1 text-xl font-bold tabular-nums">{a}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 28, rotateX: 8 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative perspective-[1200px]"
          >
            <div
              className={`relative overflow-hidden rounded-3xl border p-5 shadow-2xl ${
                dark
                  ? "border-white/[0.08] bg-white/[0.03] shadow-black/40"
                  : "border-slate-200/90 bg-white shadow-slate-900/10"
              }`}
            >
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-500 dark:text-indigo-300/90">
                    Snapshot
                  </p>
                  <p className="font-syne mt-0.5 text-lg font-bold">June overview</p>
                </div>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-300">
                  Live demo
                </span>
              </div>
              <div className="space-y-3">
                {[
                  { label: "Income", v: "₹1.8L", tone: "text-emerald-600 dark:text-emerald-300" },
                  { label: "Spend", v: "₹1.1L", tone: "text-rose-600 dark:text-rose-300" },
                  { label: "Net", v: "₹68K", tone: "text-indigo-600 dark:text-indigo-200" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-sm ${
                      dark ? "border-white/[0.06] bg-black/20" : "border-slate-100 bg-slate-50/80"
                    }`}
                  >
                    <span className={dark ? "text-slate-300" : "text-slate-600"}>{row.label}</span>
                    <span className={`font-mono text-[13px] font-bold tabular-nums ${row.tone}`}>{row.v}</span>
                  </div>
                ))}
              </div>
              <motion.div
                aria-hidden
                className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-indigo-500/25 blur-3xl dark:bg-indigo-400/20"
                animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
            <motion.div
              className={`absolute -bottom-6 -left-4 hidden rounded-2xl border px-4 py-3 text-[12px] shadow-lg md:block ${
                dark ? "border-white/[0.08] bg-[#0c0c18]/95 text-slate-200" : "border-slate-200 bg-white text-slate-700"
              }`}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            >
              Filters react instantly—no page reloads.
            </motion.div>
          </motion.div>
        </div>

        <section id="features" className="mt-24 scroll-mt-28">
          <h2 className="font-syne text-2xl font-bold sm:text-3xl">What you get</h2>
          <p className={`mt-2 max-w-2xl text-[15px] ${dark ? "text-slate-400" : "text-slate-600"}`}>
            Opinionated layout, flexible data. Swap the mock layer for an API when you are ready.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {features.map((f, i) => (
              <motion.article
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={`rounded-2xl border p-5 transition hover:-translate-y-0.5 ${
                  dark
                    ? "border-white/[0.07] bg-white/[0.03] hover:border-indigo-500/25"
                    : "border-slate-200/90 bg-white hover:border-indigo-200"
                }`}
              >
                <f.icon className="h-5 w-5 text-indigo-500 dark:text-indigo-300" strokeWidth={1.75} />
                <h3 className="mt-3 font-syne text-base font-bold">{f.title}</h3>
                <p className={`mt-2 text-[13px] leading-relaxed ${dark ? "text-slate-400" : "text-slate-600"}`}>
                  {f.body}
                </p>
              </motion.article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
