import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { adminAPI } from "../../services/api";
import PageTransition from "../../components/ui/PageTransition";

function cn(...classes) { return classes.filter(Boolean).join(" "); }

function AnimatedStat({ end, label, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const obj = { val: 0 };
    gsap.to(obj, { val: end, duration: 0.6, ease: "power2.out",
      onUpdate: () => { if (ref.current) ref.current.textContent = Math.round(obj.val); },
    });
  }, [end]);
  return (
    <div className={cn("border border-graphite-400 px-5 py-3", className)}>
      <p ref={ref} className="font-mono text-lg font-light text-beige-100">{end}</p>
      <p className="font-display text-[9px] uppercase tracking-widest text-warmgray-500">{label}</p>
    </div>
  );
}

function TableSkeleton({ rows = 5 }) {
  return (
    <div className="animate-pulse">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 border-b border-graphite-500 px-5 py-4">
          <div className="h-3 w-40 rounded-sm bg-graphite-500" />
          <div className="h-3 w-28 rounded-sm bg-graphite-500" />
          <div className="h-3 w-16 rounded-sm bg-graphite-500" />
          <div className="ml-auto h-3 w-16 rounded-sm bg-graphite-500" />
        </div>
      ))}
    </div>
  );
}

function ConfirmDialog({ title, message, onConfirm, onCancel, isDanger = true }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-graphite-900/80">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        className="w-[380px] border border-graphite-400 bg-graphite-800 p-6">
        <p className="font-display text-sm font-medium text-beige-100">{title}</p>
        <p className="mt-2 font-display text-xs text-warmgray-400">{message}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button onClick={onCancel}
            className="border border-graphite-400 px-4 py-2 font-display text-[10px] uppercase tracking-widest text-warmgray-400 transition-colors hover:border-warmgray-400">Cancel</button>
          <button onClick={onConfirm}
            className={cn("px-4 py-2 font-display text-[10px] font-semibold uppercase tracking-widest transition-colors",
              isDanger ? "bg-danger-500 text-beige-200 hover:bg-danger-400" : "bg-emerald-500 text-graphite-900 hover:bg-emerald-400"
            )}>
            Confirm
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function AdminShops() {
  const [shops, setShops] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [confirmShop, setConfirmShop] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page_size: 100 };
      if (search) params.search = search;
      if (statusFilter) params.status = statusFilter;
      const res = await adminAPI.shops(params);
      setShops(res.data.results);
    } finally { setLoading(false); }
  }, [search, statusFilter]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleSuspend = async () => {
    if (!confirmShop) return;
    try {
      await adminAPI.suspendShop(confirmShop.id);
      setConfirmShop(null);
      fetchData();
    } catch {}
  };

  const stats = {
    total: shops.length,
    active: shops.filter((s) => s.is_active).length,
    suspended: shops.filter((s) => !s.is_active).length,
  };

  return (
    <PageTransition>
      <div className="mb-6 flex items-end justify-between">
        <div>
          <p className="font-display text-[10px] uppercase tracking-[0.22em] text-warmgray-400">Admin Panel</p>
          <h1 className="mt-1 font-display text-[clamp(1.6rem,3vw,2.8rem)] font-light leading-[0.88] tracking-tighter text-beige-100">
            Shop
            <br /><span className="text-emerald-400">Oversight.</span>
          </h1>
        </div>
      </div>

      <div className="mb-6 flex gap-px">
        <AnimatedStat end={stats.total} label="Total Shops" />
        <AnimatedStat end={stats.active} label="Active" className="border-emerald-500/30 bg-emerald-700/10" />
        <AnimatedStat end={stats.suspended} label="Suspended" className="border-danger-500/30 bg-danger-600/10" />
      </div>

      <div className="mb-px flex items-center border border-graphite-400">
        <div className="relative flex-1">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-warmgray-500">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by store name, email, phone..."
            className="w-full border-0 bg-graphite-700 py-3 pl-9 pr-4 font-display text-sm text-beige-200 placeholder-warmgray-500 outline-none focus:bg-graphite-600"
          />
        </div>
        {search && <button onClick={() => setSearch("")} className="px-3 text-warmgray-500 transition-colors hover:text-beige-200">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
        </button>}
      </div>

      <div className="mb-4 flex gap-px border border-graphite-400 bg-graphite-600 px-1 py-1">
        {[
          { key: null, label: "All" },
          { key: "active", label: "Active" },
          { key: "suspended", label: "Suspended" },
        ].map((opt) => (
          <button key={opt.key ?? "all"}
            onClick={() => setStatusFilter(statusFilter === opt.key ? null : opt.key)}
            className={cn("px-3 py-1.5 font-display text-[10px] uppercase tracking-widest transition-colors",
              statusFilter === opt.key ? "bg-emerald-400/10 text-emerald-300" : "text-warmgray-400 hover:text-warmgray-200")}>
            {opt.label}
          </button>
        ))}
      </div>

      <div className="border border-graphite-400 bg-graphite-800">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-graphite-400 bg-graphite-600/50">
                {["Store", "Contact", "Products", "Customers", "Status", "Joined", "Actions"].map((h) => (
                  <th key={h} className="px-5 py-3 text-left font-display text-[10px] font-medium uppercase tracking-widest text-warmgray-400">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={7} className="p-0"><TableSkeleton /></td></tr>
              ) : shops.length === 0 ? (
                <tr><td colSpan={7} className="px-5 py-12 text-center font-display text-xs text-warmgray-500">No shops found</td></tr>
              ) : (
                shops.map((s, i) => (
                  <motion.tr key={s.id}
                    initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: i * 0.02 }}
                    className="border-b border-graphite-500 transition-colors hover:bg-graphite-600/60"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="grid h-8 w-8 place-items-center border border-graphite-400 bg-graphite-700">
                          <span className="font-display text-xs font-medium text-beige-200">{s.store_name?.charAt(0) || "S"}</span>
                        </div>
                        <div>
                          <p className="font-display text-sm font-medium text-beige-200">{s.store_name || "Unnamed Store"}</p>
                          <p className="font-mono text-[9px] text-warmgray-500">@{s.username}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-display text-xs text-warmgray-300">{s.email || "—"}</p>
                      <p className="font-mono text-[10px] text-warmgray-500">{s.phone || "—"}</p>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-beige-200">{s.product_count}</td>
                    <td className="px-5 py-3.5 font-mono text-xs text-beige-200">{s.customer_count}</td>
                    <td className="px-5 py-3.5">
                      <span className={cn(
                        "inline-flex items-center gap-1.5 font-mono text-[10px]",
                        s.is_active ? "text-emerald-300" : "text-danger-400"
                      )}>
                        <span className={cn("inline-block h-1.5 w-1.5 rounded-full", s.is_active ? "bg-emerald-400" : "bg-danger-400")} />
                        {s.is_active ? "Active" : "Suspended"}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-[10px] text-warmgray-500">
                      {new Date(s.date_joined).toLocaleDateString("en-IN")}
                    </td>
                    <td className="px-5 py-3.5">
                      <button onClick={() => setConfirmShop(s)}
                        className={cn(
                          "px-2.5 py-1 font-display text-[8px] uppercase tracking-widest transition-colors",
                          s.is_active
                            ? "border border-warning-500/50 text-warning-300 hover:bg-warning-600/20"
                            : "border border-emerald-500/50 text-emerald-300 hover:bg-emerald-700/20"
                        )}>
                        {s.is_active ? "Suspend" : "Activate"}
                      </button>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {confirmShop && (
          <ConfirmDialog
            title={`${confirmShop.is_active ? "Suspend" : "Activate"} Shop`}
            message={`Are you sure you want to ${confirmShop.is_active ? "suspend" : "activate"} "${confirmShop.store_name}"? ${confirmShop.is_active ? "Customers will not be able to use this store." : "The store will be restored."}`}
            onConfirm={handleSuspend}
            onCancel={() => setConfirmShop(null)}
            isDanger={confirmShop.is_active}
          />
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
