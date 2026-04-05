// InsightsSection.jsx
// src/components/InsightsSection.jsx

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useFinance } from "./FinanceContext";

// ── TextGenerateEffect (Aceternity inline replica) ────────────────────────────
function TextGenerateEffect({ text, delay = 0 }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <motion.span key={i}
          initial={{ opacity:0, filter:"blur(5px)", y:3 }}
          animate={{ opacity:1, filter:"blur(0px)", y:0 }}
          transition={{ duration:0.3, delay: delay + i * 0.04, ease:[0.22,1,0.36,1] }}
          className="inline-block mr-[0.27em]"
        >{word}</motion.span>
      ))}
    </>
  );
}

const STYLES = {
  warning:  { icon:"⚠️", border:"border-amber-500/20",   bg:"bg-amber-500/5",   tag:"bg-amber-500/15  text-amber-400  border-amber-500/20",  dot:"#f59e0b", label:"Warning"   },
  positive: { icon:"✅", border:"border-emerald-500/20", bg:"bg-emerald-500/5", tag:"bg-emerald-500/15 text-emerald-400 border-emerald-500/20",dot:"#34d399", label:"Insight"   },
  tip:      { icon:"💡", border:"border-indigo-500/20",  bg:"bg-indigo-500/5",  tag:"bg-indigo-500/15  text-indigo-400 border-indigo-500/20",  dot:"#818cf8", label:"Tip"       },
  info:     { icon:"📊", border:"border-sky-500/20",     bg:"bg-sky-500/5",     tag:"bg-sky-500/15     text-sky-400    border-sky-500/20",     dot:"#38bdf8", label:"Analytics" },
};

function buildInsights(transactions, summary) {
  const catMap = {};
  transactions.filter(t=>t.type==="expense").forEach(t=>{ catMap[t.category]=(catMap[t.category]||0)+Math.abs(t.amount); });
  const sortedCats    = Object.entries(catMap).sort((a,b)=>b[1]-a[1]);
  const topCat        = sortedCats[0];
  const savingsRate   = Math.round((summary.balance/summary.totalIncome)*100);
  const investAmt     = catMap["Investment"]||0;
  const pending       = transactions.filter(t=>t.status==="pending");
  const techSpend     = catMap["Technology"]||0;
  const out = [];

  // 1 — top category
  if (topCat) {
    const pct = Math.round((topCat[1]/summary.totalExpense)*100);
    out.push(pct>25
      ? { type:"warning",  text:`Your ${topCat[0]} spend accounts for ${pct}% of total expenses — ₹${topCat[1].toLocaleString("en-IN")} this month. Consider auditing recurring costs to reduce this.` }
      : { type:"positive", text:`Great balance! Your top category ${topCat[0]} is at a healthy ${pct}% of monthly expenses. Spending distribution looks well managed.` }
    );
  }
  // 2 — savings rate
  out.push(savingsRate>=50
    ? { type:"positive", text:`Outstanding savings rate of ${savingsRate}% this month — ₹${summary.balance.toLocaleString("en-IN")} saved. You are significantly ahead of the recommended 20-30% benchmark.` }
    : savingsRate>=20
    ? { type:"info",     text:`Your savings rate of ${savingsRate}% is healthy. Automating SIPs can lock in this discipline and accelerate long-term wealth compounding through market cycles.` }
    : { type:"warning",  text:`Savings rate is ${savingsRate}% — below the 20% rule of thumb. Trimming discretionary spend could free up ₹${Math.round(summary.totalIncome*0.2-summary.balance).toLocaleString("en-IN")} extra per month.` }
  );
  // 3 — investment health
  if (investAmt>0) {
    const pct=Math.round((investAmt/summary.totalIncome)*100);
    out.push({ type:pct>=10?"positive":"tip", text:pct>=10
      ? `You are channelling ${pct}% of income into investments — excellent! At 12% CAGR, ₹${investAmt.toLocaleString("en-IN")}/month could grow to ₹${Math.round(investAmt*12*6.35).toLocaleString("en-IN")} in 5 years.`
      : `Currently investing ${pct}% of income. Increasing your SIP by just ₹${Math.round(summary.totalIncome*0.15-investAmt).toLocaleString("en-IN")} would hit the recommended 15% allocation target.`
    });
  }
  // 4 — pending transactions
  if (pending.length>0) {
    const amt=pending.reduce((s,t)=>s+Math.abs(t.amount),0);
    out.push({ type:"info", text:`${pending.length} pending transaction${pending.length>1?"s":""} totalling ₹${amt.toLocaleString("en-IN")} await settlement. Verify these clear before reconciling your month-end balance.` });
  } else if (techSpend>10000) {
    out.push({ type:"tip", text:`Cloud and tech subscriptions reached ₹${techSpend.toLocaleString("en-IN")}. Switching to annual billing on SaaS tools typically saves 15-20% — worth a quick audit.` });
  }
  return out.slice(0,4);
}

function InsightCard({ insight, index, visible }) {
  const s = STYLES[insight.type]||STYLES.info;
  return (
    <motion.div
      initial={{ opacity:0, y:18 }} animate={visible?{opacity:1,y:0}:{opacity:0,y:18}}
      transition={{ duration:0.45, delay:index*0.1, ease:[0.22,1,0.36,1] }}
      className={`relative rounded-2xl border ${s.border} ${s.bg} p-5 overflow-hidden`}>
      <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full blur-2xl opacity-25" style={{background:s.dot}}/>
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-sm">{s.icon}</span>
          <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-widest border ${s.tag}`}>{s.label}</span>
          <div className="ml-auto w-1.5 h-1.5 rounded-full animate-pulse" style={{background:s.dot}}/>
        </div>
        {visible && (
          <p className="text-sm leading-relaxed text-slate-700 dark:text-white/80">
            <TextGenerateEffect text={insight.text} delay={index*0.18}/>
          </p>
        )}
      </div>
    </motion.div>
  );
}

export default function InsightsSection() {
  const { transactions, summary } = useFinance();
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);
  const insights = buildInsights(transactions, summary);

  useEffect(()=>{
    const el=ref.current; if(!el) return;
    const obs=new IntersectionObserver(([e])=>{ if(e.isIntersecting) setVisible(true); },{threshold:0.1});
    obs.observe(el); return ()=>obs.disconnect();
  },[]);

  return (
    <section ref={ref} className="mt-8 mb-10">
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">Insights</p>
          <h2 className="font-syne text-xl font-bold text-slate-900 dark:text-white">Financial intelligence</h2>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-violet-300/60 bg-violet-50 px-3 py-1.5 text-[10px] font-semibold text-violet-700 dark:border-violet-500/20 dark:bg-violet-500/5 dark:text-violet-300">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse"/>Live Analysis
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {insights.map((ins,i)=><InsightCard key={i} insight={ins} index={i} visible={visible}/>)}
      </div>
      <p className="mt-5 text-center text-[10px] text-slate-400 dark:text-white/35">Derived from your demo data · not advice.</p>
    </section>
  );
}
