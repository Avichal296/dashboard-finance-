// TransactionsTable.jsx
// src/components/TransactionsTable.jsx

import React, { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useFinance } from "./FinanceContext";

// ── TracingBeam (Aceternity inline replica) ───────────────────────────────────
function TracingBeam({ children }) {
  const ref = useRef(null);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (rect.height + window.innerHeight)));
      setPct(p);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  const top = Math.max(0, pct * 100 - 12);
  const ht  = Math.min(100, pct * 100 + 30) - top;

  return (
    <div ref={ref} className="relative flex gap-5">
      <div className="hidden md:flex flex-col items-center w-5 flex-shrink-0 pt-3">
        <div className="relative w-px flex-1 rounded-full bg-slate-200 dark:bg-white/[0.06]">
          <div className="absolute inset-x-0 rounded-full transition-all duration-150"
            style={{ top:`${top}%`, height:`${ht}%`, background:"linear-gradient(to bottom,transparent,#818cf8,#38bdf8,transparent)", boxShadow:"0 0 8px rgba(129,140,248,.7)" }}
          />
          <div className="absolute left-1/2 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-indigo-500 bg-white shadow-lg shadow-indigo-500/30 transition-all duration-150 dark:border-indigo-400 dark:bg-[#0d0d18] dark:shadow-indigo-500/40"
            style={{ top:`${pct * 93}%` }}
          />
        </div>
      </div>
      <div className="flex-1 min-w-0">{children}</div>
    </div>
  );
}

// ── Micro icons ───────────────────────────────────────────────────────────────
const SearchIcon  = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>;
const EditIcon    = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-3.5 h-3.5"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>;
const TrashIcon   = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-3.5 h-3.5"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>;
const Chev = ({ up }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3 h-3">{up ? <polyline points="18 15 12 9 6 15"/> : <polyline points="6 9 12 15 18 9"/>}</svg>;

function StatusBadge({ status }) {
  const s = { completed:"bg-emerald-500/10 text-emerald-400 border-emerald-500/20", pending:"bg-amber-500/10 text-amber-400 border-amber-500/20", failed:"bg-red-500/10 text-red-400 border-red-500/20" };
  return <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${s[status]||s.completed}`}>{status}</span>;
}

function Amount({ amount, type }) {
  const pos = type === "income";
  return <span className={`font-mono text-sm font-bold ${pos ? "text-emerald-700 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}>{pos?"+":" −"} ₹{Math.abs(amount).toLocaleString("en-IN")}</span>;
}

function SortBtn({ column, label, sortConfig, onSort }) {
  const active = sortConfig.key === column;
  return (
    <button type="button" onClick={() => onSort(column)} className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider transition-colors ${active ? "text-indigo-600 dark:text-indigo-400" : "text-slate-500 hover:text-slate-800 dark:text-white/45 dark:hover:text-white/75"}`}>
      {label} <span className={active?"opacity-100":"opacity-30"}><Chev up={active && sortConfig.direction==="asc"}/></span>
    </button>
  );
}

// ── Edit Modal ────────────────────────────────────────────────────────────────
function EditModal({ txn, onClose, onSave }) {
  const [form, setForm] = useState({ ...txn });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm dark:bg-black/70" onClick={onClose}>
      <motion.div initial={{ scale:.92, y:20 }} animate={{ scale:1, y:0 }} exit={{ scale:.92, y:20 }}
        transition={{ type:"spring", stiffness:350, damping:28 }}
        className="w-full max-w-md rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-[#0d0d18]" onClick={e=>e.stopPropagation()}>
        <h3 className="mb-5 font-syne text-base font-bold text-slate-900 dark:text-white">Edit Transaction</h3>
        <div className="space-y-3">
          {[{key:"title",label:"Title",type:"text"},{key:"description",label:"Description",type:"text"},{key:"amount",label:"Amount (₹)",type:"number"},{key:"date",label:"Date",type:"date"}].map(f=>(
            <div key={f.key}>
              <label className="mb-1 block text-[9px] font-bold uppercase tracking-widest text-slate-500 dark:text-white/45">{f.label}</label>
              <input type={f.type} value={form[f.key]} onChange={e=>set(f.key,e.target.value)}
                className="w-full rounded-xl border border-slate-200/90 bg-white px-3 py-2 text-sm text-slate-900 transition-colors focus:border-indigo-500/50 focus:outline-none dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-white"/>
            </div>
          ))}
          <div>
            <label className="mb-1 block text-[9px] font-bold uppercase tracking-widest text-slate-500 dark:text-white/45">Type</label>
            <select value={form.type} onChange={e=>set("type",e.target.value)}
              className="w-full rounded-xl border border-slate-200/90 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500/50 focus:outline-none dark:border-white/[0.08] dark:bg-[#0d0d18] dark:text-white">
              <option value="income">Income</option><option value="expense">Expense</option>
            </select>
          </div>
        </div>
        <div className="mt-6 flex gap-3">
          <button type="button" onClick={onClose} className="flex-1 rounded-xl border border-slate-200 py-2 text-sm text-slate-600 transition-colors hover:text-slate-900 dark:border-white/10 dark:text-white/55 dark:hover:text-white/85">Cancel</button>
          <button type="button" onClick={()=>{ onSave(form.id,form); onClose(); }} className="flex-1 rounded-xl bg-indigo-600 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-colors hover:bg-indigo-500">Save Changes</button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ── Add Modal ─────────────────────────────────────────────────────────────────
function AddModal({ onClose, onAdd }) {
  const [form, setForm] = useState({ title:"", description:"", amount:"", date: new Date().toISOString().split("T")[0], type:"expense", category:"Shopping", status:"completed", icon:"💳", account:"HDFC Savings ****4821" });
  const set = (k,v) => setForm(f=>({...f,[k]:v}));
  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm dark:bg-black/70" onClick={onClose}>
      <motion.div initial={{ scale:.92,y:20 }} animate={{ scale:1,y:0 }} exit={{ scale:.92,y:20 }}
        transition={{ type:"spring", stiffness:350, damping:28 }}
        className="w-full max-w-md rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-[#0d0d18]" onClick={e=>e.stopPropagation()}>
        <h3 className="mb-5 font-syne text-base font-bold text-slate-900 dark:text-white">Add Transaction</h3>
        <div className="space-y-3">
          {[{key:"title",label:"Title",type:"text"},{key:"description",label:"Description",type:"text"},{key:"amount",label:"Amount (₹)",type:"number"},{key:"date",label:"Date",type:"date"}].map(f=>(
            <div key={f.key}>
              <label className="mb-1 block text-[9px] font-bold uppercase tracking-widest text-slate-500 dark:text-white/45">{f.label}</label>
              <input type={f.type} value={form[f.key]} onChange={e=>set(f.key,e.target.value)} placeholder={f.label}
                className="w-full rounded-xl border border-slate-200/90 bg-white px-3 py-2 text-sm text-slate-900 transition-colors focus:border-indigo-500/50 focus:outline-none dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-white"/>
            </div>
          ))}
          <div>
            <label className="mb-1 block text-[9px] font-bold uppercase tracking-widest text-slate-500 dark:text-white/45">Type</label>
            <select value={form.type} onChange={e=>set("type",e.target.value)}
              className="w-full rounded-xl border border-slate-200/90 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500/50 focus:outline-none dark:border-white/[0.08] dark:bg-[#0d0d18] dark:text-white">
              <option value="income">Income</option><option value="expense">Expense</option>
            </select>
          </div>
        </div>
        <div className="mt-6 flex gap-3">
          <button type="button" onClick={onClose} className="flex-1 rounded-xl border border-slate-200 py-2 text-sm text-slate-600 transition-colors hover:text-slate-900 dark:border-white/10 dark:text-white/55 dark:hover:text-white/85">Cancel</button>
          <button type="button" onClick={()=>{ if(!form.title||!form.amount) return; onAdd({...form,amount:Number(form.amount)}); onClose(); }}
            className="flex-1 rounded-xl bg-indigo-600 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-colors hover:bg-indigo-500">Add Transaction</button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ── Main export ───────────────────────────────────────────────────────────────
export default function TransactionsTable() {
  const { filteredTransactions, searchQuery, setSearchQuery, selectedCategory, setSelectedCategory,
    selectedType, setSelectedType, sortConfig, handleSort, ALL_CATEGORIES, ALL_TYPES,
    isAdmin, editTransaction, deleteTransaction, addTransaction, isAddModalOpen, closeAddModal } = useFinance();
  const [editTarget, setEditTarget] = useState(null);

  const handleDelete = (id) => { if(window.confirm("Delete this transaction?")) deleteTransaction(id); };
  const netTotal = filteredTransactions.reduce((s,t)=>s+t.amount,0);

  return (
    <section className="mt-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">Ledger</p>
          <h2 className="font-syne text-xl font-bold text-slate-900 dark:text-white">All Transactions</h2>
        </div>
        <div className="text-xs tabular-nums text-slate-500 dark:text-white/50">{filteredTransactions.length} entries</div>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-white/40"><SearchIcon/></span>
          <input type="text" placeholder="Search transactions…" value={searchQuery} onChange={e=>setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-200/90 bg-white py-2.5 pl-9 pr-4 text-sm text-slate-900 placeholder-slate-400 transition-all focus:border-indigo-500/40 focus:outline-none dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-white dark:placeholder-white/35 dark:focus:bg-white/[0.06]"/>
        </div>
        <select value={selectedCategory} onChange={e=>setSelectedCategory(e.target.value)}
          className="min-w-[140px] rounded-xl border border-slate-200/90 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-indigo-500/40 focus:outline-none dark:border-white/[0.08] dark:bg-[#0d0d18] dark:text-white/85">
          {ALL_CATEGORIES.map(c=><option key={c} value={c}>{c}</option>)}
        </select>
        <div className="flex overflow-hidden rounded-xl border border-slate-200/90 bg-slate-50/80 dark:border-white/[0.08] dark:bg-white/[0.02]">
          {ALL_TYPES.map(t=>(
            <button type="button" key={t} onClick={()=>setSelectedType(t)}
              className={`px-4 py-2.5 text-xs font-semibold capitalize transition-colors ${selectedType===t ? t==="income"?"bg-emerald-500/15 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400":t==="expense"?"bg-red-500/15 text-red-700 dark:bg-red-500/20 dark:text-red-400":"bg-indigo-500/15 text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-400" : "text-slate-500 hover:text-slate-800 dark:text-white/45 dark:hover:text-white/75"}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <TracingBeam>
        <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white/90 backdrop-blur-md dark:border-white/[0.07] dark:bg-[#0a0a15]/75">
          <div className="hidden grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 border-b border-slate-200/80 bg-slate-50/90 px-5 py-3 dark:border-white/[0.06] dark:bg-white/[0.02] md:grid">
            <SortBtn column="title"  label="Transaction" sortConfig={sortConfig} onSort={handleSort}/>
            <SortBtn column="date"   label="Date"        sortConfig={sortConfig} onSort={handleSort}/>
            <SortBtn column="amount" label="Amount"      sortConfig={sortConfig} onSort={handleSort}/>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-white/50">Status</span>
            {isAdmin && <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-white/50">Actions</span>}
          </div>

          {/* Rows */}
          <AnimatePresence mode="popLayout">
            {filteredTransactions.length === 0 ? (
              <motion.div initial={{opacity:0}} animate={{opacity:1}} className="py-16 text-center text-sm text-slate-500 dark:text-white/35">
                No transactions match your filters.
              </motion.div>
            ) : filteredTransactions.map((txn, i) => (
              <motion.div key={txn.id} layout
                initial={{ opacity:0, x:-16 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:16 }}
                transition={{ duration:0.2, delay: Math.min(i*0.025, 0.3), ease:[0.22,1,0.36,1] }}
                className="group flex items-center gap-4 border-b border-slate-100 px-5 py-3.5 transition-colors last:border-0 hover:bg-slate-50/90 dark:border-white/[0.04] dark:hover:bg-white/[0.03] md:grid md:grid-cols-[2fr_1fr_1fr_1fr_auto]">
                <div className="flex min-w-0 flex-1 items-center gap-3 md:flex-none">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl border border-slate-200/90 bg-slate-50 text-base dark:border-white/[0.06] dark:bg-white/[0.04]">{txn.icon}</div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{txn.title}</p>
                    <p className="truncate text-[10px] text-slate-500 dark:text-white/45">{txn.category}</p>
                  </div>
                </div>
                <p className="hidden font-mono text-xs text-slate-500 dark:text-white/50 md:block">{new Date(txn.date).toLocaleDateString("en-IN",{day:"2-digit",month:"short"})}</p>
                {/* Amount */}
                <Amount amount={txn.amount} type={txn.type}/>
                {/* Status */}
                <div className="hidden md:block"><StatusBadge status={txn.status}/></div>
                {/* Actions */}
                {isAdmin && (
                  <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <motion.button type="button" whileHover={{scale:1.1}} whileTap={{scale:.9}} onClick={()=>setEditTarget(txn)}
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200/90 bg-white text-slate-500 transition-all hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-white/45 dark:hover:border-indigo-500/30 dark:hover:bg-indigo-500/20 dark:hover:text-indigo-400">
                      <EditIcon/>
                    </motion.button>
                    <motion.button type="button" whileHover={{scale:1.1}} whileTap={{scale:.9}} onClick={()=>handleDelete(txn.id)}
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200/90 bg-white text-slate-500 transition-all hover:border-red-300 hover:bg-red-50 hover:text-red-600 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-white/45 dark:hover:border-red-500/30 dark:hover:bg-red-500/20 dark:hover:text-red-400">
                      <TrashIcon/>
                    </motion.button>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Footer */}
          <div className="flex items-center justify-between border-t border-slate-200/80 bg-slate-50/80 px-5 py-3 dark:border-white/[0.04] dark:bg-white/[0.01]">
            <p className="text-[10px] text-slate-500 dark:text-white/45">Showing {filteredTransactions.length} of 23 transactions</p>
            <p className="font-mono text-[10px] text-slate-500 dark:text-white/45">Net: <span className={netTotal>=0?"text-emerald-700 dark:text-emerald-400/80":"text-red-600 dark:text-red-400/80"}>₹{netTotal.toLocaleString("en-IN")}</span></p>
          </div>
        </div>
      </TracingBeam>

      <AnimatePresence>
        {editTarget && <EditModal txn={editTarget} onClose={()=>setEditTarget(null)} onSave={(id,data)=>{editTransaction(id,data);setEditTarget(null);}}/>}
        {isAddModalOpen && <AddModal onClose={closeAddModal} onAdd={addTransaction}/>}
      </AnimatePresence>
    </section>
  );
}
