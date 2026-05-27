import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { adminAPI } from "../../services/api";
import PageTransition from "../../components/ui/PageTransition";

function formatINR(n) {
  return "₹ " + Number(n).toLocaleString("en-IN", { minimumFractionDigits: 2 });
}

function cn(...classes) { return classes.filter(Boolean).join(" "); }

function TableSkeleton({ rows = 6 }) {
  return (
    <div className="animate-pulse">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 border-b border-graphite-500 px-5 py-4">
          <div className="h-3 w-36 rounded-sm bg-graphite-500" />
          <div className="h-3 w-24 rounded-sm bg-graphite-500" />
          <div className="h-3 w-16 rounded-sm bg-graphite-500" />
          <div className="h-3 w-20 rounded-sm bg-graphite-500" />
          <div className="ml-auto h-3 w-16 rounded-sm bg-graphite-500" />
        </div>
      ))}
    </div>
  );
}

function txTypeStyle(type) {
  const map = {
    purchase: { label: "Purchase", color: "text-emerald-300", bg: "bg-emerald-700/15" },
    payment: { label: "Payment", color: "text-warning-300", bg: "bg-warning-600/15" },
    opening: { label: "Opening", color: "text-beige-300", bg: "bg-graphite-500" },
    adjustment: { label: "Adjustment", color: "text-warmgray-200", bg: "bg-graphite-500" },
  };
  return map[type] || map.purchase;
}

export default function AdminOrders() {
  const [txns, setTxns] = useState([]);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState(null);
  const [daysFilter, setDaysFilter] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page_size: 100 };
      if (search) params.search = search;
      if (typeFilter) params.type = typeFilter;
      if (daysFilter) params.days = daysFilter;
      const res = await adminAPI.transactions(params);
      setTxns(res.data.results);
    } finally { setLoading(false); }
  }, [search, typeFilter, daysFilter]);

  useEffect(() => { fetchData(); }, [fetchData]);

  return (
    <PageTransition>
      <div className="mb-6 flex items-end justify-between">
        <div>
          <p className="font-display text-[10px] uppercase tracking-[0.22em] text-warmgray-400">
            Monitoring
          </p>
          <h1 className="mt-1 font-display text-[clamp(1.6rem,3vw,2.8rem)] font-light leading-[0.88] tracking-tighter text-beige-100">
            Transaction
            <br />
            <span className="text-emerald-400">Log.</span>
          </h1>
        </div>
        <p className="font-mono text-[10px] text-warmgray-500">{txns.length} transactions</p>
      </div>

      {/* Search */}
      <div className="mb-px flex items-center border border-graphite-400">
        <div className="relative flex-1">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-warmgray-500">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by customer name, phone, or reference..."
            className="w-full border-0 bg-graphite-700 py-3 pl-9 pr-4 font-display text-sm text-beige-200 placeholder-warmgray-500 outline-none focus:bg-graphite-600"
          />
        </div>
        {search && (
          <button onClick={() => setSearch("")} className="px-3 text-warmgray-500 transition-colors hover:text-beige-200">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="mb-4 flex flex-wrap gap-px border border-graphite-400 bg-graphite-600 px-1 py-1">
        {/* Type */}
        {[
          { key: null, label: "All Types" },
          { key: "purchase", label: "Purchases" },
          { key: "payment", label: "Payments" },
          { key: "opening", label: "Opening" },
          { key: "adjustment", label: "Adjustments" },
        ].map((opt) => (
          <button key={opt.key ?? "all-types"}
            onClick={() => setTypeFilter(typeFilter === opt.key ? null : opt.key)}
            className={cn("px-3 py-1.5 font-display text-[9px] uppercase tracking-widest transition-colors",
              typeFilter === opt.key ? "bg-emerald-400/10 text-emerald-300" : "text-warmgray-400 hover:text-warmgray-200")}>
            {opt.label}
          </button>
        ))}
        <span className="mx-1 w-px bg-graphite-400" />
        {/* Days */}
        {[
          { key: null, label: "All Time" },
          { key: "7", label: "7 Days" },
          { key: "30", label: "30 Days" },
          { key: "90", label: "90 Days" },
        ].map((opt) => (
          <button key={opt.key ?? "all-days"}
            onClick={() => setDaysFilter(daysFilter === opt.key ? null : opt.key)}
            className={cn("px-3 py-1.5 font-display text-[9px] uppercase tracking-widest transition-colors",
              daysFilter === opt.key ? "bg-emerald-400/10 text-emerald-300" : "text-warmgray-400 hover:text-warmgray-200")}>
            {opt.label}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="border border-graphite-400 bg-graphite-800">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-graphite-400 bg-graphite-600/50">
                {["Date", "Customer", "Type", "Description", "Reference", "Amount"].map((h) => (
                  <th key={h} className="px-5 py-3 text-left font-display text-[10px] font-medium uppercase tracking-widest text-warmgray-400">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6} className="p-0"><TableSkeleton /></td></tr>
              ) : txns.length === 0 ? (
                <tr><td colSpan={6} className="px-5 py-12 text-center font-display text-xs text-warmgray-500">No transactions found</td></tr>
              ) : (
                txns.map((tx, i) => {
                  const style = txTypeStyle(tx.type);
                  return (
                    <motion.tr key={tx.id}
                      initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: i * 0.015 }}
                      className="border-b border-graphite-500 transition-colors hover:bg-graphite-600/60"
                    >
                      <td className="px-5 py-3.5 font-mono text-[11px] text-warmgray-400">
                        {new Date(tx.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      </td>
                      <td className="px-5 py-3.5">
                        <p className="font-display text-sm font-medium text-beige-200">{tx.customer_name}</p>
                        <p className="font-mono text-[9px] text-warmgray-500">{tx.customer_phone}</p>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className={cn("inline-block px-2 py-0.5 font-mono text-[9px]", style.color, style.bg)}>
                          {style.label}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-display text-xs text-warmgray-400">
                        {tx.description || "—"}
                      </td>
                      <td className="px-5 py-3.5 font-mono text-[10px] text-warmgray-500">
                        {tx.reference || "—"}
                      </td>
                      <td className={cn("px-5 py-3.5 text-right font-mono text-sm",
                        tx.type === "payment" ? "text-emerald-300" : "text-beige-200"
                      )}>
                        {tx.type === "payment" ? "− " : "+ "}
                        {formatINR(tx.amount)}
                      </td>
                    </motion.tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </PageTransition>
  );
}
