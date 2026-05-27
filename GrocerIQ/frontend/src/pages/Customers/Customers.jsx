import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { customersAPI } from "../../services/api";
import PageTransition from "../../components/ui/PageTransition";

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function formatINR(n) {
  return "₹ " + Number(n).toLocaleString("en-IN", { minimumFractionDigits: 2 });
}

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function txTypeLabel(type) {
  const map = {
    purchase: { label: "Purchase", color: "text-emerald-300", bg: "bg-emerald-700/15" },
    payment: { label: "Payment", color: "text-warning-300", bg: "bg-warning-600/15" },
    opening: { label: "Opening", color: "text-beige-300", bg: "bg-graphite-500" },
    adjustment: { label: "Adjustment", color: "text-warmgray-200", bg: "bg-graphite-500" },
  };
  return map[type] || map.purchase;
}

/* ------------------------------------------------------------------ */
/*  Animated Stat                                                      */
/* ------------------------------------------------------------------ */

function AnimatedStat({ end, label, prefix = "", className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const obj = { val: 0 };
    gsap.to(obj, {
      val: end,
      duration: 0.8,
      ease: "power2.out",
      onUpdate: () => {
        if (ref.current) ref.current.textContent = prefix + Math.round(obj.val).toLocaleString("en-IN");
      },
    });
  }, [end]);
  return (
    <div className={cn("flex flex-col justify-center border border-graphite-400 px-5 py-3", className)}>
      <p ref={ref} className="font-mono text-xl font-light text-beige-100">{prefix}{Number(end).toLocaleString("en-IN")}</p>
      <p className="font-display text-[9px] uppercase tracking-widest text-warmgray-500">{label}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Table skeleton                                                     */
/* ------------------------------------------------------------------ */

function TableSkeleton({ rows = 6 }) {
  return (
    <div className="animate-pulse">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 border-b border-graphite-500 px-5 py-4">
          <div className="h-3 w-36 rounded-sm bg-graphite-500" />
          <div className="h-3 w-24 rounded-sm bg-graphite-500" />
          <div className="h-3 w-20 rounded-sm bg-graphite-500" />
          <div className="ml-auto h-3 w-16 rounded-sm bg-graphite-500" />
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Customer Detail Ledger                                             */
/* ------------------------------------------------------------------ */

function CustomerLedger({ customer, onClose }) {
  const [transactions, setTransactions] = useState([]);
  const [loadingTx, setLoadingTx] = useState(true);

  useEffect(() => {
    setLoadingTx(true);
    customersAPI
      .detail(customer.id)
      .then((res) => setTransactions(res.data.transactions || []))
      .finally(() => setLoadingTx(false));
  }, [customer.id]);

  const isDue = Number(customer.balance) > 0;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-40 bg-graphite-900/70"
    >
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="fixed right-0 top-0 z-50 flex h-full w-[580px] flex-col border-l border-graphite-400 bg-graphite-800"
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-graphite-400 px-6 py-5">
          <div>
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center border border-graphite-400 bg-graphite-700">
                <span className="font-display text-sm font-medium text-beige-200">
                  {customer.name.charAt(0)}
                </span>
              </div>
              <div>
                <p className="font-display text-base font-light text-beige-100">{customer.name}</p>
                <p className="font-mono text-[11px] text-warmgray-400">{customer.phone}</p>
              </div>
            </div>
            {customer.email && (
              <p className="mt-2 font-display text-[11px] text-warmgray-500">{customer.email}</p>
            )}
            {customer.address && (
              <p className="mt-0.5 font-display text-[11px] text-warmgray-500">{customer.address}</p>
            )}
          </div>
          <button onClick={onClose} className="text-warmgray-500 transition-colors hover:text-beige-200">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Balance card */}
        <div className={cn(
          "mx-5 mt-5 flex items-center justify-between border px-5 py-4",
          isDue ? "border-warning-500/30 bg-warning-600/10" : "border-emerald-500/30 bg-emerald-700/10"
        )}>
          <div>
            <p className="font-display text-[9px] uppercase tracking-widest text-warmgray-500">
              {isDue ? "Outstanding Balance" : "Balance Clear"}
            </p>
            <p className={cn(
              "mt-1 font-mono text-xl font-light tracking-tight",
              isDue ? "text-warning-200" : "text-emerald-300"
            )}>
              {isDue ? formatINR(customer.balance) : "₹ 0.00"}
            </p>
          </div>
          <div className="text-right">
            <p className="font-display text-[9px] uppercase tracking-widest text-warmgray-500">
              Credit Limit
            </p>
            <p className="mt-1 font-mono text-sm text-beige-200">
              {formatINR(customer.credit_limit)}
            </p>
          </div>
        </div>

        {/* Quick stats */}
        <div className="mx-5 mt-3 flex gap-3">
          <div className="flex-1 border border-graphite-500 px-4 py-2.5">
            <p className="font-display text-[9px] uppercase tracking-widest text-warmgray-500">
              Purchases
            </p>
            <p className="font-mono text-sm text-beige-200">{customer.total_purchases}</p>
          </div>
          <div className="flex-1 border border-graphite-500 px-4 py-2.5">
            <p className="font-display text-[9px] uppercase tracking-widest text-warmgray-500">
              Last Purchase
            </p>
            <p className="font-mono text-sm text-beige-200">
              {customer.last_purchase_date
                ? new Date(customer.last_purchase_date).toLocaleDateString("en-IN")
                : "—"}
            </p>
          </div>
          <div className="flex-1 border border-graphite-500 px-4 py-2.5">
            <p className="font-display text-[9px] uppercase tracking-widest text-warmgray-500">
              Since
            </p>
            <p className="font-mono text-sm text-beige-200">
              {new Date(customer.created_at).toLocaleDateString("en-IN")}
            </p>
          </div>
        </div>

        {/* Ledger / Transactions */}
        <div className="mt-5 flex-1 overflow-hidden">
          <div className="border-b border-graphite-400 px-5 py-3">
            <p className="font-display text-[9px] uppercase tracking-widest text-warmgray-500">
              Ledger History
            </p>
          </div>
          <div className="h-full overflow-y-auto pb-32">
            {loadingTx ? (
              <div className="space-y-3 p-5">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="h-12 animate-pulse rounded-sm bg-graphite-600" />
                ))}
              </div>
            ) : transactions.length === 0 ? (
              <div className="flex h-32 items-center justify-center">
                <p className="font-display text-xs text-warmgray-500">No transactions</p>
              </div>
            ) : (
              <div className="divide-y divide-graphite-500">
                {transactions.map((tx) => {
                  const t = txTypeLabel(tx.type);
                  return (
                    <div
                      key={tx.id}
                      className="flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-graphite-600/40"
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-3">
                        <div className={cn("px-2 py-0.5 font-mono text-[9px]", t.color, t.bg)}>
                          {t.label}
                        </div>
                        <p className="truncate font-display text-xs text-warmgray-400">
                          {tx.description || "—"}
                        </p>
                      </div>
                      <span className="font-mono text-[10px] text-warmgray-500">
                        {new Date(tx.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                      </span>
                      <span className={cn(
                        "w-24 text-right font-mono text-sm",
                        tx.type === "payment" ? "text-emerald-300" : "text-beige-200"
                      )}>
                        {tx.type === "payment" ? "− " : "+ "}
                        {formatINR(tx.amount)}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  New Customer Drawer                                                */
/* ------------------------------------------------------------------ */

function NewCustomerDrawer({ onClose, onSave }) {
  const [form, setForm] = useState({
    name: "", phone: "", email: "", address: "",
    credit_limit: "", opening_balance: "", notes: "",
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) {
      setError("Name and phone are required");
      return;
    }
    setSaving(true);
    setError("");
    try {
      await customersAPI.create({
        ...form,
        credit_limit: form.credit_limit ? parseFloat(form.credit_limit) : 0,
        opening_balance: form.opening_balance ? parseFloat(form.opening_balance) : 0,
      });
      onSave();
    } catch (err) {
      const detail = err.response?.data;
      setError(detail?.phone?.[0] || detail?.name?.[0] || "Failed to create customer");
    } finally {
      setSaving(false);
    }
  };

  const fc = "w-full border border-graphite-500 bg-graphite-700 px-3 py-2.5 font-display text-xs text-beige-200 placeholder-warmgray-500 outline-none transition-colors focus:border-emerald-400";
  const lc = "font-display text-[9px] uppercase tracking-widest text-warmgray-500";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-40 bg-graphite-900/60"
    >
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="fixed right-0 top-0 z-50 flex h-full w-[480px] flex-col border-l border-graphite-400 bg-graphite-800"
      >
        <div className="flex items-center justify-between border-b border-graphite-400 px-5 py-4">
          <div>
            <p className="font-display text-[9px] uppercase tracking-widest text-warmgray-500">
              New Customer
            </p>
            <p className="mt-0.5 font-display text-base font-light text-beige-100">
              Add to ledger
            </p>
          </div>
          <button onClick={onClose} className="text-warmgray-500 transition-colors hover:text-beige-200">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5">
          {error && (
            <div className="mb-4 border border-danger-400/30 bg-danger-600/20 px-4 py-2.5">
              <p className="font-mono text-[10px] text-danger-400">{error}</p>
            </div>
          )}

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className={lc}>Customer Name *</label>
              <input required value={form.name} onChange={handleChange("name")} placeholder="Full name" className={fc} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className={lc}>Phone *</label>
                <input required value={form.phone} onChange={handleChange("phone")} placeholder="9876543210" className={cn(fc, "font-mono")} />
              </div>
              <div className="space-y-1.5">
                <label className={lc}>Email</label>
                <input type="email" value={form.email} onChange={handleChange("email")} placeholder="email@example.com" className={fc} />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className={lc}>Address</label>
              <textarea value={form.address} onChange={handleChange("address")} rows={2} placeholder="Full address" className={fc} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className={lc}>Credit Limit</label>
                <input type="number" min="0" value={form.credit_limit} onChange={handleChange("credit_limit")} placeholder="10000" className={cn(fc, "font-mono")} />
              </div>
              <div className="space-y-1.5">
                <label className={lc}>Opening Balance</label>
                <input type="number" min="0" value={form.opening_balance} onChange={handleChange("opening_balance")} placeholder="0" className={cn(fc, "font-mono")} />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className={lc}>Notes</label>
              <textarea value={form.notes} onChange={handleChange("notes")} rows={2} placeholder="Any notes..." className={fc} />
            </div>
          </div>
        </form>

        <div className="flex items-center justify-end gap-3 border-t border-graphite-400 px-5 py-4">
          <button type="button" onClick={onClose}
            className="border border-graphite-400 px-5 py-2.5 font-display text-[10px] uppercase tracking-widest text-warmgray-400 transition-colors hover:border-warmgray-400 hover:text-beige-200">
            Cancel
          </button>
          <button type="submit" onClick={handleSubmit} disabled={saving}
            className="bg-emerald-500 px-5 py-2.5 font-display text-[10px] font-semibold uppercase tracking-widest text-graphite-900 transition-colors hover:bg-emerald-400 disabled:opacity-40">
            {saving ? "Saving..." : "Add Customer"}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Customers Page                                                */
/* ------------------------------------------------------------------ */

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [stats, setStats] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showNewDrawer, setShowNewDrawer] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page_size: 100 };
      if (search) params.search = search;
      if (statusFilter) params.status = statusFilter;
      const [custRes, statsRes] = await Promise.all([
        customersAPI.list(params),
        customersAPI.stats(),
      ]);
      setCustomers(custRes.data.results);
      setStats(statsRes.data);
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  useEffect(() => { fetchData(); }, [fetchData]);

  return (
    <PageTransition>
      {/* Header */}
      <div className="mb-6 flex items-end justify-between">
        <div>
          <p className="font-display text-[10px] uppercase tracking-[0.22em] text-warmgray-400">
            Customer Ledger
          </p>
          <h1 className="mt-1 font-display text-[clamp(1.6rem,3vw,2.8rem)] font-light leading-[0.88] tracking-tighter text-beige-100">
            Udhaar &amp;
            <br />
            <span className="text-emerald-400">Accounts.</span>
          </h1>
        </div>
        <button
          onClick={() => setShowNewDrawer(true)}
          className="flex items-center gap-2 border border-emerald-500 px-4 py-2.5 font-display text-[10px] font-semibold uppercase tracking-widest text-emerald-300 transition-colors hover:bg-emerald-700 hover:text-emerald-200"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          New Customer
        </button>
      </div>

      {/* Stats */}
      {stats && (
        <div className="mb-6 flex gap-px">
          <AnimatedStat end={stats.total_customers} label="Total Customers" />
          <AnimatedStat end={stats.due_customers} label="With Due" className="border-warning-500/40 bg-warning-600/10" />
          <AnimatedStat end={parseFloat(stats.total_outstanding)} label="Total Outstanding" prefix="₹ " className="border-warning-500/40 bg-warning-600/10" />
        </div>
      )}

      {/* Search + filter */}
      <div className="mb-px flex items-center border border-graphite-400">
        <div className="relative flex-1">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-warmgray-500">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text" value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or phone..."
            className="w-full border-0 bg-graphite-700 py-3 pl-9 pr-4 font-display text-sm text-beige-200 placeholder-warmgray-500 outline-none focus:bg-graphite-600"
          />
        </div>
        {search && (
          <button onClick={() => setSearch("")} className="px-3 text-warmgray-500 transition-colors hover:text-beige-200">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>

      {/* Status pills */}
      <div className="mb-4 flex gap-px border border-graphite-400 bg-graphite-600 px-1 py-1">
        {[
          { key: null, label: "All Customers" },
          { key: "due", label: "Has Due" },
          { key: "clear", label: "Balance Clear" },
        ].map((opt) => (
          <button
            key={opt.key ?? "all"}
            onClick={() => setStatusFilter(statusFilter === opt.key ? null : opt.key)}
            className={cn(
              "px-3 py-1.5 font-display text-[10px] uppercase tracking-widest transition-colors",
              statusFilter === opt.key ? "bg-emerald-400/10 text-emerald-300" : "text-warmgray-400 hover:text-warmgray-200"
            )}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Customers table */}
      <div className="border border-graphite-400 bg-graphite-800">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-graphite-400 bg-graphite-600/50">
                {["Customer", "Phone", "Purchases", "Last Purchase", "Balance", "Status", ""].map((h) => (
                  <th key={h} className="px-5 py-3 text-left font-display text-[10px] font-medium uppercase tracking-widest text-warmgray-400">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={7} className="p-0"><TableSkeleton /></td></tr>
              ) : customers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-12 text-center">
                    <p className="font-display text-xs text-warmgray-500">
                      {search || statusFilter ? "No customers match your filters" : "No customers yet"}
                    </p>
                  </td>
                </tr>
              ) : (
                customers.map((c, i) => {
                  const bal = parseFloat(c.balance);
                  const isDue = bal > 0;
                  const util = c.credit_limit > 0 ? Math.min(100, (bal / parseFloat(c.credit_limit)) * 100) : 0;
                  return (
                    <motion.tr
                      key={c.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: i * 0.03 }}
                      onClick={() => setSelectedCustomer(c)}
                      className="group cursor-pointer border-b border-graphite-500 transition-colors hover:bg-graphite-600/60"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="grid h-9 w-9 flex-shrink-0 place-items-center border border-graphite-400 bg-graphite-700">
                            <span className="font-display text-sm font-medium text-beige-200">
                              {c.name.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <p className="font-display text-sm font-medium text-beige-200">{c.name}</p>
                            {c.email && <p className="font-mono text-[9px] text-warmgray-500">{c.email}</p>}
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 font-mono text-[11px] text-warmgray-300">{c.phone}</td>
                      <td className="px-5 py-4 font-mono text-xs text-warmgray-300">{c.total_purchases}</td>
                      <td className="px-5 py-4 font-mono text-[11px] text-warmgray-400">
                        {c.last_purchase_date
                          ? new Date(c.last_purchase_date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })
                          : "—"}
                      </td>
                      <td className="px-5 py-4">
                        <span className={cn("font-mono text-sm", isDue ? "text-warning-200" : "text-emerald-300")}>
                          {formatINR(bal)}
                        </span>
                        {c.credit_limit > 0 && (
                          <div className="mt-1 flex items-center gap-2">
                            <div className="h-1 w-16 bg-graphite-500">
                              <div
                                className={cn("h-full transition-all", isDue ? "bg-warning-400" : "bg-emerald-500")}
                                style={{ width: `${util}%` }}
                              />
                            </div>
                            <span className="font-mono text-[8px] text-warmgray-500">{Math.round(util)}%</span>
                          </div>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        <span className={cn(
                          "inline-block px-2 py-0.5 font-mono text-[9px]",
                          isDue
                            ? "bg-warning-600/20 text-warning-300"
                            : "bg-emerald-700/15 text-emerald-300"
                        )}>
                          {isDue ? "Due" : "Clear"}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
                          className="text-warmgray-600 opacity-0 transition-opacity group-hover:opacity-100">
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                      </td>
                    </motion.tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-graphite-400 px-5 py-2.5">
          <p className="font-mono text-[10px] text-warmgray-500">
            {customers.length} customer{customers.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {/* Detail ledger drawer */}
      <AnimatePresence>
        {selectedCustomer && (
          <CustomerLedger
            customer={selectedCustomer}
            onClose={() => setSelectedCustomer(null)}
          />
        )}
      </AnimatePresence>

      {/* New customer drawer */}
      <AnimatePresence>
        {showNewDrawer && (
          <NewCustomerDrawer
            onClose={() => setShowNewDrawer(false)}
            onSave={() => { setShowNewDrawer(false); fetchData(); }}
          />
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
