// BentoGrid.jsx
// Aceternity-style Bento Grid with GlowingEffect, Sparkles, Framer Motion lift
// Drop this into src/components/BentoGrid.jsx

import React, { useRef, useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { useFinance } from "./FinanceContext";

// ─── Design tokens ────────────────────────────────────────────────────────────
const COLORS = {
  income:  "#34d399",   // emerald-400
  expense: "#f87171",   // red-400
  balance: "#818cf8",   // indigo-400
  pie: ["#818cf8", "#34d399", "#f87171", "#fbbf24", "#38bdf8", "#a78bfa", "#fb923c"],
};

// ─── Sparkles (inline Aceternity replica) ─────────────────────────────────────
function Sparkle({ style }) {
  return (
    <motion.div
      className="pointer-events-none absolute rounded-full"
      style={{
        width: style.size,
        height: style.size,
        top: style.top,
        left: style.left,
        background: style.color,
        boxShadow: `0 0 ${style.size * 2}px ${style.color}`,
        ...style,
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
      transition={{ duration: style.duration, delay: style.delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

function SparklesBackground({ count = 28, colors = ["#818cf8","#38bdf8","#34d399","#fbbf24"] }) {
  const [sparkles, setSparkles] = useState([]);
  const paletteKey = colors.join(",");

  useEffect(() => {
    // Sparkle layout is derived from count/palette; effect avoids Math.random during render (purity rule).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSparkles(
      Array.from({ length: count }, (_, i) => ({
        id: i,
        size: Math.random() * 4 + 2,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        color: colors[Math.floor(Math.random() * colors.length)],
        duration: Math.random() * 2 + 1.5,
        delay: Math.random() * 3,
      }))
    );
  }, [count, paletteKey]); // eslint-disable-line react-hooks/exhaustive-deps -- colors via paletteKey

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {sparkles.map(s => <Sparkle key={s.id} style={s} />)}
    </div>
  );
}

// ─── GlowingEffect border (inline Aceternity replica) ─────────────────────────
function GlowingBorder({ children, className = "" }) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = useCallback((e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    setOpacity(1);
  }, []);

  const handleMouseLeave = useCallback(() => setOpacity(0), []);

  return (
    <div
      ref={ref}
      className={`relative ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Glow mask */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(129,140,248,0.15), transparent 40%)`,
        }}
      />
      {/* Animated border */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(200px circle at ${position.x}px ${position.y}px, rgba(129,140,248,0.5), transparent 60%)`,
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          padding: "1px",
          borderRadius: "1rem",
        }}
      />
      {children}
    </div>
  );
}

// ─── Lift Card wrapper ─────────────────────────────────────────────────────────
function LiftCard({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.2, ease: "easeOut" } }}
      className={className}
    >
      <GlowingBorder className="h-full">
        <div className="relative h-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white/90 p-5 shadow-sm backdrop-blur-md dark:border-white/[0.08] dark:bg-[#0d0d14]/80 dark:shadow-none">
          {children}
        </div>
      </GlowingBorder>
    </motion.div>
  );
}

// ─── Custom Tooltip ────────────────────────────────────────────────────────────
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-slate-200/90 bg-white/95 px-4 py-3 text-xs shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-[#13131f]/90">
      <p className="mb-1 font-medium text-slate-500 dark:text-white/50">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }} className="font-semibold">
          {p.name}: ₹{Number(p.value).toLocaleString("en-IN")}
        </p>
      ))}
    </div>
  );
}

// ─── Currency formatter ────────────────────────────────────────────────────────
const formatCurrency = (n) =>
  n >= 100000
    ? `₹${(n / 100000).toFixed(1)}L`
    : n >= 1000
    ? `₹${(n / 1000).toFixed(0)}K`
    : `₹${n}`;

// ─── Card 1: Balance Trend Area Chart ─────────────────────────────────────────
function BalanceTrendCard() {
  const { monthlyTrend, theme } = useFinance();
  const axisColor = theme === "dark" ? "#94a3b8" : "#64748b";
  const chartData = monthlyTrend.map(m => ({
    ...m,
    balance: m.income - m.expense,
  }));

  return (
    <LiftCard className="col-span-12 md:col-span-7 lg:col-span-7 min-h-[280px]" delay={0.05}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs font-semibold tracking-widest text-indigo-400 uppercase">Balance Trend</p>
          <h3 className="mt-0.5 text-lg font-bold text-slate-900 dark:text-white">6-Month Overview</h3>
        </div>
        <div className="flex gap-3 text-xs text-slate-500 dark:text-white/50">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-indigo-400 inline-block"/>Balance</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-400 inline-block"/>Income</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-400 inline-block"/>Expense</span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={190}>
        <AreaChart data={chartData} margin={{ top: 4, right: 4, bottom: 0, left: -10 }}>
          <defs>
            <linearGradient id="gbBalance" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor={COLORS.balance} stopOpacity={0.3}/>
              <stop offset="95%" stopColor={COLORS.balance} stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="gbIncome" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor={COLORS.income} stopOpacity={0.2}/>
              <stop offset="95%" stopColor={COLORS.income} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <XAxis dataKey="month" tick={{ fill: axisColor, fontSize: 11 }} axisLine={false} tickLine={false}/>
          <YAxis tickFormatter={formatCurrency} tick={{ fill: axisColor, fontSize: 10 }} axisLine={false} tickLine={false} width={52}/>
          <Tooltip content={<CustomTooltip/>}/>
          <Area type="monotone" dataKey="income"  stroke={COLORS.income}  strokeWidth={1.5} fill="url(#gbIncome)"  dot={false} name="Income"/>
          <Area type="monotone" dataKey="balance" stroke={COLORS.balance} strokeWidth={2}   fill="url(#gbBalance)" dot={false} name="Balance"/>
        </AreaChart>
      </ResponsiveContainer>
    </LiftCard>
  );
}

// ─── Card 2: Total Balance with Sparkles ──────────────────────────────────────
function TotalBalanceCard() {
  const { summary } = useFinance();
  const isPositive = summary.balance >= 0;

  return (
    <LiftCard className="col-span-12 md:col-span-5 lg:col-span-5 min-h-[280px]" delay={0.1}>
      <SparklesBackground count={22} colors={["#818cf8","#38bdf8","#a78bfa","#c084fc"]}/>
      <div className="relative z-10 h-full flex flex-col justify-between">
        <div>
          <p className="text-xs font-semibold tracking-widest text-indigo-400 uppercase">Total Balance</p>
          <motion.p
            className={`mt-3 text-4xl font-black tracking-tight ${isPositive ? "text-slate-900 dark:text-white" : "text-red-600 dark:text-red-400"}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            ₹{Math.abs(summary.balance).toLocaleString("en-IN")}
          </motion.p>
          <p className="mt-1 text-xs text-slate-500 dark:text-white/45">Updated just now</p>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-4">
          <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-3">
            <p className="text-emerald-400 text-[10px] font-semibold uppercase tracking-widest mb-1">Income</p>
            <p className="text-emerald-300 text-lg font-bold">
              ₹{(summary.totalIncome / 1000).toFixed(0)}K
            </p>
          </div>
          <div className="rounded-xl bg-red-500/10 border border-red-500/20 p-3">
            <p className="text-red-400 text-[10px] font-semibold uppercase tracking-widest mb-1">Expense</p>
            <p className="text-red-300 text-lg font-bold">
              ₹{(summary.totalExpense / 1000).toFixed(0)}K
            </p>
          </div>
        </div>

        {/* Savings rate bar */}
        <div className="mt-4">
          <div className="mb-1 flex justify-between text-[10px] text-slate-500 dark:text-white/50">
            <span>Savings rate</span>
            <span>{Math.round((summary.balance / summary.totalIncome) * 100)}%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-sky-400"
              initial={{ width: 0 }}
              animate={{ width: `${Math.max(0, Math.round((summary.balance / summary.totalIncome) * 100))}%` }}
              transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>
      </div>
    </LiftCard>
  );
}

// ─── Card 3: Income vs Expense Bar Chart ──────────────────────────────────────
function IncomeExpenseCard() {
  const { monthlyTrend, theme } = useFinance();
  const axisColor = theme === "dark" ? "#94a3b8" : "#64748b";
  return (
    <LiftCard className="col-span-12 md:col-span-6 lg:col-span-5 min-h-[260px]" delay={0.15}>
      <div className="mb-4">
        <p className="text-xs font-semibold tracking-widest text-emerald-400 uppercase">Cash Flow</p>
        <h3 className="mt-0.5 text-base font-bold text-slate-900 dark:text-white">Income vs Expenses</h3>
      </div>
      <ResponsiveContainer width="100%" height={185}>
        <BarChart data={monthlyTrend} barGap={4} margin={{ top: 4, right: 4, bottom: 0, left: -10 }}>
          <XAxis dataKey="month" tick={{ fill: axisColor, fontSize: 11 }} axisLine={false} tickLine={false}/>
          <YAxis tickFormatter={formatCurrency} tick={{ fill: axisColor, fontSize: 10 }} axisLine={false} tickLine={false} width={50}/>
          <Tooltip content={<CustomTooltip/>}/>
          <Bar dataKey="income"  name="Income"  fill={COLORS.income}  radius={[4,4,0,0]} maxBarSize={22}/>
          <Bar dataKey="expense" name="Expense" fill={COLORS.expense} radius={[4,4,0,0]} maxBarSize={22}/>
        </BarChart>
      </ResponsiveContainer>
    </LiftCard>
  );
}

// ─── Card 4: Category Spending Pie ────────────────────────────────────────────
function CategoryPieCard() {
  const { categoryBreakdown, theme } = useFinance();
  const top6 = categoryBreakdown.sort((a,b) => b.value - a.value).slice(0, 6);
  const [active, setActive] = useState(null);

  return (
    <LiftCard className="col-span-12 md:col-span-6 lg:col-span-7 min-h-[260px]" delay={0.2}>
      <div className="mb-2">
        <p className="text-xs font-semibold tracking-widest text-amber-400 uppercase">Spending</p>
        <h3 className="mt-0.5 text-base font-bold text-slate-900 dark:text-white">Category Breakdown</h3>
      </div>
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <ResponsiveContainer width={160} height={160}>
          <PieChart>
            <Pie
              data={top6}
              cx="50%" cy="50%"
              innerRadius={44} outerRadius={72}
              paddingAngle={3}
              dataKey="value"
              onMouseEnter={(_, i) => setActive(i)}
              onMouseLeave={() => setActive(null)}
              stroke="none"
            >
              {top6.map((_, i) => (
                <Cell
                  key={i}
                  fill={COLORS.pie[i % COLORS.pie.length]}
                  opacity={active === null || active === i ? 1 : 0.35}
                />
              ))}
            </Pie>
            <Tooltip
              formatter={(v) => [`₹${Number(v).toLocaleString("en-IN")}`, ""]}
              contentStyle={{
                background: theme === "dark" ? "#13131f" : "#ffffff",
                border: theme === "dark" ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(15,23,42,0.08)",
                borderRadius: 12,
                fontSize: 12,
              }}
              labelStyle={{ color: theme === "dark" ? "#ffffff80" : "#475569" }}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="flex-1 grid grid-cols-1 gap-1.5 w-full">
          {top6.map((c, i) => {
            const total = top6.reduce((s, x) => s + x.value, 0);
            const pct   = Math.round((c.value / total) * 100);
            return (
              <div key={i} className="flex items-center gap-2 text-xs">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: COLORS.pie[i % COLORS.pie.length]}}/>
                <span className="flex-1 truncate text-slate-600 dark:text-white/65">{c.name}</span>
                <span className="font-semibold text-slate-800 dark:text-white/85">{pct}%</span>
              </div>
            );
          })}
        </div>
      </div>
    </LiftCard>
  );
}

// ─── BentoGrid export ─────────────────────────────────────────────────────────
export default function BentoGrid() {
  return (
    <div className="grid grid-cols-12 gap-4 w-full">
      <BalanceTrendCard />
      <TotalBalanceCard />
      <IncomeExpenseCard />
      <CategoryPieCard />
    </div>
  );
}
