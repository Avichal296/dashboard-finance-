import React, { Suspense, lazy, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useFinance } from "../FinanceContext";
import ThemeToggle from "../components/ThemeToggle";

const BentoGrid = lazy(() => import("../BentoGrid"));
const TransactionsTable = lazy(() => import("../TransactionsTable"));
const InsightsSection = lazy(() => import("../InsightsSection"));
// ── Skeleton loaders ─────────────────────────────────────────────────────────
function SkeletonCard({ className = "" }) {
  return (
    <div
      className={`rounded-2xl border border-slate-200/90 bg-slate-100/90 animate-pulse dark:border-white/[0.06] dark:bg-white/[0.025] ${className}`}
    >
      <div className="p-5 space-y-3">
        <div className="h-2.5 w-24 rounded-full bg-slate-300/80 dark:bg-white/[0.07]" />
        <div className="h-5 w-40 rounded-full bg-slate-200/90 dark:bg-white/[0.05]" />
        <div className="h-32 rounded-xl bg-slate-200/70 dark:bg-white/[0.04]" />
      </div>
    </div>
  );
}
function BentoSkeleton() {
  return (
    <div className="grid grid-cols-12 gap-4">
      <SkeletonCard className="col-span-12 md:col-span-7 h-72"/>
      <SkeletonCard className="col-span-12 md:col-span-5 h-72"/>
      <SkeletonCard className="col-span-12 md:col-span-6 h-60"/>
      <SkeletonCard className="col-span-12 md:col-span-6 h-60"/>
    </div>
  );
}
function TableSkeleton() {
  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-100/80 animate-pulse dark:border-white/[0.06] dark:bg-white/[0.025]">
      <div className="flex gap-3 border-b border-slate-200/80 p-5 dark:border-white/[0.04]">
        <div className="h-8 flex-1 rounded-xl bg-slate-200/90 dark:bg-white/[0.04]" />
        <div className="h-8 w-32 rounded-xl bg-slate-200/90 dark:bg-white/[0.04]" />
        <div className="h-8 w-28 rounded-xl bg-slate-200/90 dark:bg-white/[0.04]" />
      </div>
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-4 border-b border-slate-200/60 px-5 py-4 last:border-0 dark:border-white/[0.03]"
        >
          <div className="h-8 w-8 rounded-xl bg-slate-200/90 dark:bg-white/[0.05]" />
          <div className="flex-1 space-y-1.5">
            <div className="h-3 w-32 rounded-full bg-slate-300/80 dark:bg-white/[0.06]" />
            <div className="h-2 w-20 rounded-full bg-slate-200/80 dark:bg-white/[0.04]" />
          </div>
          <div className="h-3 w-20 rounded-full bg-slate-200/90 dark:bg-white/[0.05]" />
          <div className="h-5 w-16 rounded-full bg-slate-200/80 dark:bg-white/[0.04]" />
        </div>
      ))}
    </div>
  );
}

// ── Icons (inline SVG) ────────────────────────────────────────────────────────
const Icon = {
  Grid:     ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-[15px] h-[15px]"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>,
  List:     ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-[15px] h-[15px]"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>,
  Chart:    ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-[15px] h-[15px]"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>,
  Wallet:   ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-[15px] h-[15px]"><path d="M20 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/><path d="M16 14h.01M2 10h20"/></svg>,
  Settings: ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-[15px] h-[15px]"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
  Logout:   ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-[15px] h-[15px]"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
  Shield:   ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-[15px] h-[15px]"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  Eye:      ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-[15px] h-[15px]"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  Menu:     ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  Close:    ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  Bell:     ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
  Plus:     ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className="w-3.5 h-3.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  Sparkle:  ()=><svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3"><path d="M12 2l1.5 5.5L19 9l-5.5 1.5L12 16l-1.5-5.5L5 9l5.5-1.5L12 2z"/></svg>,
};

function AuroraBackground({ children }) {
  const { theme } = useFinance();
  const isDark = theme === "dark";
  const orbs = isDark
    ? [
        ["top-[-20%] left-[-10%] w-[700px] h-[700px]", "rgba(79,70,229,.22)", 12],
        ["top-[10%] right-[-8%] w-[550px] h-[550px]", "rgba(14,165,233,.16)", 16],
        ["bottom-[-8%] left-[28%] w-[620px] h-[480px]", "rgba(124,58,237,.12)", 20],
        ["top-[50%] left-[-5%] w-[380px] h-[380px]", "rgba(236,72,153,.07)", 24],
      ]
    : [
        ["top-[-18%] left-[-8%] w-[640px] h-[640px]", "rgba(99,102,241,.18)", 14],
        ["top-[8%] right-[-6%] w-[520px] h-[520px]", "rgba(14,165,233,.14)", 17],
        ["bottom-[-6%] left-[26%] w-[580px] h-[460px]", "rgba(124,58,237,.1)", 19],
        ["top-[46%] left-[-4%] w-[360px] h-[360px]", "rgba(236,72,153,.08)", 23],
      ];
  const gridStyle = isDark
    ? "linear-gradient(rgba(255,255,255,.42) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.42) 1px,transparent 1px)"
    : "linear-gradient(rgba(15,23,42,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(15,23,42,.07) 1px,transparent 1px)";

  return (
    <div
      className={`relative min-h-screen w-full overflow-hidden transition-colors duration-300 ${
        isDark ? "bg-[#060610] text-white" : "bg-[#f1f4fb] text-slate-900"
      }`}
    >
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {orbs.map(([cls, color, dur], i) => (
          <div
            key={i}
            className={`absolute ${cls} rounded-full blur-[110px]`}
            style={{
              background: `radial-gradient(circle,${color},transparent 70%)`,
              animation: `af${i} ${dur}s ease-in-out infinite alternate`,
            }}
          />
        ))}
        <div
          className={`absolute inset-0 ${isDark ? "opacity-[0.022]" : "opacity-[0.035]"}`}
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: "128px",
          }}
        />
        <div
          className={`absolute inset-0 ${isDark ? "opacity-[0.03]" : "opacity-[0.5]"}`}
          style={{ backgroundImage: gridStyle, backgroundSize: "64px 64px" }}
        />
      </div>
      <style>{`
        @keyframes af0{0%{transform:translate(0,0)scale(1)}100%{transform:translate(50px,35px)scale(1.14)}}
        @keyframes af1{0%{transform:translate(0,0)scale(1)}100%{transform:translate(-45px,55px)scale(1.1)}}
        @keyframes af2{0%{transform:translate(0,0)scale(1)}100%{transform:translate(38px,-38px)scale(1.18)}}
        @keyframes af3{0%{transform:translate(0,0)scale(1)}100%{transform:translate(60px,20px)scale(1.08)}}
      `}</style>
      <div className="relative z-10">{children}</div>
    </div>
  );
}

const NAV=[
  {id:"overview",label:"Overview",icon:"Grid"},
  {id:"transactions",label:"Transactions",icon:"List"},
  {id:"analytics",label:"Analytics",icon:"Chart"},
  {id:"wallet",label:"Wallet",icon:"Wallet"},
];

// ── Sidebar ───────────────────────────────────────────────────────────────────
function Sidebar({ collapsed, activeNav, setActiveNav }) {
  const { isAdmin, toggleRole } = useFinance();
  return (
    <motion.aside
      animate={{ width: collapsed ? 68 : 236 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-30 hidden h-screen flex-shrink-0 flex-col overflow-hidden border-r border-slate-200/90 bg-white/80 backdrop-blur-xl dark:border-white/[0.06] dark:bg-[rgba(6,6,17,0.78)] lg:flex"
    >
      <div className="flex items-center gap-3 overflow-hidden border-b border-slate-200/90 px-4 py-[18px] dark:border-white/[0.06]">
        <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-sky-500 shadow-lg shadow-indigo-500/30">
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="white" strokeWidth={2}>
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.18 }}
            >
              <p className="font-syne text-[13px] font-bold leading-none text-slate-900 dark:text-white">FinFlow</p>
              <p className="mt-0.5 text-[9px] tracking-wide text-slate-500 dark:text-white/55">Finance Dashboard</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <nav className="flex-1 space-y-0.5 overflow-hidden px-2 py-4">
        {NAV.map((item) => {
          const IC = Icon[item.icon];
          const active = activeNav === item.id;
          return (
            <motion.button
              key={item.id}
              onClick={() => setActiveNav(item.id)}
              whileHover={{ x: 3 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.13 }}
              className={`flex w-full items-center gap-3 overflow-hidden rounded-xl border px-3 py-[9px] text-[13px] font-medium transition-colors ${
                active
                  ? "border-indigo-500/25 bg-indigo-500/12 text-indigo-700 dark:border-indigo-500/18 dark:bg-indigo-500/14 dark:text-indigo-200"
                  : "border-transparent text-slate-600 hover:bg-slate-100/90 hover:text-slate-900 dark:text-white/60 dark:hover:bg-white/[0.05] dark:hover:text-white/90"
              }`}
            >
              <span className={`flex-shrink-0 ${active ? "text-indigo-600 dark:text-indigo-400" : ""}`}>
                <IC />
              </span>
              <AnimatePresence>
                {!collapsed && (
                  <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="whitespace-nowrap">
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
              {active && !collapsed && (
                <motion.span layoutId="sidebarDot" className="ml-auto h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400" />
              )}
            </motion.button>
          );
        })}
      </nav>
      <div className="space-y-1 border-t border-slate-200/90 px-2 py-3 dark:border-white/[0.06]">
        {!collapsed && (
          <p className="mb-2 px-2 text-[9px] font-bold uppercase tracking-widest text-slate-500 dark:text-white/50">Access Level</p>
        )}
        <button
          type="button"
          onClick={toggleRole}
          className="flex w-full cursor-pointer items-center gap-3 overflow-hidden rounded-xl border border-slate-200/90 bg-slate-50/90 px-3 py-[10px] transition-all hover:border-slate-300 hover:bg-white dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:border-white/18 dark:hover:bg-white/[0.06]"
        >
          <div
            className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-lg transition-colors ${
              isAdmin ? "bg-amber-500/18 text-amber-600 dark:text-amber-400" : "bg-sky-500/18 text-sky-600 dark:text-sky-400"
            }`}
          >
            {isAdmin ? <Icon.Shield /> : <Icon.Eye />}
          </div>
          <AnimatePresence mode="wait">
            {!collapsed && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-1 overflow-hidden text-left">
                <p className={`text-[11px] font-semibold ${isAdmin ? "text-amber-600 dark:text-amber-400" : "text-sky-600 dark:text-sky-400"}`}>
                  {isAdmin ? "Admin" : "Viewer"}
                </p>
                <p className="truncate text-[9px] text-slate-500 dark:text-white/50">
                  {isAdmin ? "Full access · tap to switch" : "Read-only · tap to switch"}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
          {!collapsed && (
            <div className={`relative h-[18px] w-8 flex-shrink-0 rounded-full transition-colors ${isAdmin ? "bg-amber-500/30" : "bg-slate-200 dark:bg-white/12"}`}>
              <motion.div
                layout
                className="absolute top-[2px] h-[14px] w-[14px] rounded-full shadow-sm"
                animate={{
                  left: isAdmin ? "calc(100% - 16px)" : "2px",
                  background: isAdmin ? "#f59e0b" : "#94a3b8",
                }}
                transition={{ type: "spring", stiffness: 480, damping: 28 }}
              />
            </div>
          )}
        </button>
        {[{ label: "Settings", icon: "Settings" }, { label: "Logout", icon: "Logout" }].map((item) => {
          const IC = Icon[item.icon];
          return (
            <motion.button
              key={item.label}
              type="button"
              whileHover={{ x: 3 }}
              transition={{ duration: 0.13 }}
              className="flex w-full items-center gap-3 overflow-hidden rounded-xl px-3 py-2 text-[13px] text-slate-500 transition-colors hover:bg-slate-100/90 hover:text-slate-800 dark:text-white/50 dark:hover:bg-white/[0.05] dark:hover:text-white/85"
            >
              <span className="flex-shrink-0">
                <IC />
              </span>
              <AnimatePresence>
                {!collapsed && (
                  <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="whitespace-nowrap">
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
    </motion.aside>
  );
}

// ── Mobile Drawer ─────────────────────────────────────────────────────────────
function MobileDrawer({ open, onClose, activeNav, setActiveNav }) {
  const { isAdmin, toggleRole } = useFinance();
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm dark:bg-black/60 lg:hidden"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-200/90 bg-white/95 backdrop-blur-xl dark:border-white/[0.06] dark:bg-[rgba(8,8,18,0.97)] lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-slate-200/90 px-5 py-4 dark:border-white/[0.06]">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-sky-500 shadow-lg shadow-indigo-500/30">
                  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="white" strokeWidth={2}>
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </div>
                <div>
                  <p className="font-syne text-[13px] font-bold text-slate-900 dark:text-white">FinFlow</p>
                  <p className="text-[9px] tracking-wide text-slate-500 dark:text-white/55">Finance Dashboard</p>
                </div>
              </div>
              <button type="button" onClick={onClose} className="p-1 text-slate-400 transition-colors hover:text-slate-800 dark:text-white/45 dark:hover:text-white/85">
                <Icon.Close />
              </button>
            </div>
            <nav className="flex-1 space-y-1 px-3 py-4">
              {NAV.map((item, i) => {
                const IC = Icon[item.icon];
                const active = activeNav === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => {
                      setActiveNav(item.id);
                      onClose();
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-[13px] font-medium ${
                      active
                        ? "border-indigo-500/25 bg-indigo-500/10 text-indigo-800 dark:border-indigo-500/18 dark:bg-indigo-500/14 dark:text-indigo-200"
                        : "border-transparent text-slate-600 hover:bg-slate-100 dark:text-white/65 dark:hover:bg-white/[0.04] dark:hover:text-white/90"
                    }`}
                  >
                    <IC />
                    {item.label}
                    {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400" />}
                  </motion.button>
                );
              })}
            </nav>
            <div className="border-t border-slate-200/90 px-3 py-4 dark:border-white/[0.06]">
              <button
                type="button"
                onClick={toggleRole}
                className="flex w-full cursor-pointer items-center gap-3 rounded-xl border border-slate-200/90 bg-slate-50/90 px-4 py-3 text-[13px] transition-all hover:border-slate-300 dark:border-white/[0.08] dark:bg-white/[0.02] dark:hover:border-white/18"
              >
                <div
                  className={`flex h-6 w-6 items-center justify-center rounded-lg ${
                    isAdmin ? "bg-amber-500/18 text-amber-600 dark:text-amber-400" : "bg-sky-500/18 text-sky-600 dark:text-sky-400"
                  }`}
                >
                  {isAdmin ? <Icon.Shield /> : <Icon.Eye />}
                </div>
                <div className="flex-1 text-left">
                  <p className={`text-[11px] font-semibold ${isAdmin ? "text-amber-600 dark:text-amber-400" : "text-sky-600 dark:text-sky-400"}`}>
                    {isAdmin ? "Admin mode" : "Viewer mode"}
                  </p>
                  <p className="text-[9px] text-slate-500 dark:text-white/50">{isAdmin ? "Tap to switch to viewer" : "Tap to switch to admin"}</p>
                </div>
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ── Top Header ────────────────────────────────────────────────────────────────
function TopHeader({ onMenuClick, setCollapsed }) {
  const { isAdmin, summary, openAddModal } = useFinance();
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200/90 bg-white/75 px-4 py-3 backdrop-blur-xl dark:border-white/[0.06] dark:bg-[rgba(6,6,16,0.88)] md:px-6">
      <div className="flex items-center gap-3">
        <button type="button" onClick={onMenuClick} className="p-1 text-slate-500 transition-colors hover:text-slate-900 lg:hidden dark:text-white/55 dark:hover:text-white">
          <Icon.Menu />
        </button>
        <button
          type="button"
          onClick={() => setCollapsed((p) => !p)}
          className="hidden p-1 text-slate-400 transition-colors hover:text-slate-800 lg:flex dark:text-white/45 dark:hover:text-white/80"
        >
          <Icon.Menu />
        </button>
        <div>
          <h1 className="font-syne text-[15px] font-bold leading-none text-slate-900 dark:text-white">Overview</h1>
          <p className="mt-0.5 text-[10px] text-slate-500 dark:text-white/55">June 2025 · Financial summary</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <div className="hidden items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/80 px-3 py-1.5 text-[11px] dark:border-white/[0.08] dark:bg-white/[0.04] sm:flex">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500 dark:bg-emerald-400" />
          <span className="text-slate-500 dark:text-white/60">Net:</span>
          <span className="font-bold tabular-nums text-emerald-700 dark:text-emerald-300">₹{(summary.balance / 1000).toFixed(1)}K</span>
        </div>
        <ThemeToggle />
        <button
          type="button"
          className="relative flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200/90 bg-white/80 text-slate-500 transition-colors hover:bg-slate-50 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-white/55 dark:hover:bg-white/[0.08] dark:hover:text-white/85"
        >
          <Icon.Bell />
          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400" />
        </button>
        <AnimatePresence>
          {isAdmin && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              onClick={openAddModal}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="flex cursor-pointer items-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-1.5 text-[11px] font-semibold text-white shadow-lg shadow-indigo-500/25 transition-colors hover:bg-indigo-500"
            >
              <Icon.Plus />
              <span className="hidden sm:inline">Add</span>
            </motion.button>
          )}
        </AnimatePresence>
        <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-[11px] font-bold text-white">A</div>
      </div>
    </header>
  );
}

function StatsStrip() {
  const { summary, filteredTransactions } = useFinance();
  const pending = filteredTransactions.filter(t=>t.status==="pending").length;
  const stats = [
    { label: "Transactions", value: filteredTransactions.length, color: "text-slate-900 dark:text-white" },
    { label: "Pending", value: pending, color: "text-amber-600 dark:text-amber-400" },
    { label: "Total Income", value: `₹${(summary.totalIncome / 1000).toFixed(0)}K`, color: "text-emerald-700 dark:text-emerald-400" },
    { label: "Total Expense", value: `₹${(summary.totalExpense / 1000).toFixed(0)}K`, color: "text-red-600 dark:text-red-400" },
  ];
  return (
    <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.06 }}
          className="rounded-xl border border-slate-200/90 bg-white/80 px-4 py-3 dark:border-white/[0.06] dark:bg-white/[0.03]"
        >
          <p className="text-[9px] font-bold uppercase tracking-widest text-slate-500 dark:text-white/55">{s.label}</p>
          <p className={`font-syne mt-1 text-xl font-black tabular-nums ${s.color}`}>{s.value}</p>
        </motion.div>
      ))}
    </div>
  );
}

function ViewerBanner() {
  const { isAdmin, toggleRole } = useFinance();
  return (
    <AnimatePresence>
      {!isAdmin&&(
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="mb-4 flex flex-col gap-2 rounded-xl border border-sky-300/50 bg-sky-50/90 px-4 py-2.5 text-[11px] sm:flex-row sm:items-center sm:justify-between dark:border-sky-500/25 dark:bg-sky-500/[0.06]"
        >
          <div className="flex items-center gap-2 text-sky-800 dark:text-sky-300">
            <Icon.Eye />
            <span className="font-medium">Viewer mode — read-only. Add, edit, and delete are off.</span>
          </div>
          <button
            type="button"
            onClick={toggleRole}
            className="cursor-pointer font-semibold text-sky-700 underline underline-offset-2 transition-colors hover:text-sky-900 dark:text-sky-200 dark:hover:text-white"
          >
            Switch to admin
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ── Inner app (uses context) ──────────────────────────────────────────────────
export default function DashboardPage() {
  const [collapsed,  setCollapsed]  = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeNav,  setActiveNav]  = useState("overview");

  return (
    <AuroraBackground>
      <div className="flex min-h-screen">
        <Sidebar collapsed={collapsed} activeNav={activeNav} setActiveNav={setActiveNav}/>
        <MobileDrawer open={mobileOpen} onClose={()=>setMobileOpen(false)} activeNav={activeNav} setActiveNav={setActiveNav}/>
        <div className="flex-1 flex flex-col min-w-0">
          <TopHeader onMenuClick={()=>setMobileOpen(true)} setCollapsed={setCollapsed}/>
          <main className="flex-1 px-4 md:px-6 py-5 overflow-y-auto">
            <ViewerBanner/>
            <StatsStrip/>
            <Suspense fallback={<BentoSkeleton/>}>
              <BentoGrid/>
            </Suspense>
            <Suspense fallback={<TableSkeleton/>}>
              <TransactionsTable/>
            </Suspense>
            <Suspense fallback={<div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">{[...Array(4)].map((_,i)=><SkeletonCard key={i} className="h-28"/>)}</div>}>
              <InsightsSection/>
            </Suspense>
            <p className="mt-6 pb-4 text-center text-[9px] uppercase tracking-widest text-slate-400 dark:text-white/35">
              FinFlow · Finance workspace · {new Date().getFullYear()}
            </p>
          </main>
        </div>
      </div>
    </AuroraBackground>
  );
}
