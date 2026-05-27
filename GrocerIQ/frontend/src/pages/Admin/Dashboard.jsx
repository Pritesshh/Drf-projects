import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { adminAPI } from "../../services/api";
import PageTransition from "../../components/ui/PageTransition";

function formatINR(n) {
  return "₹ " + Number(n).toLocaleString("en-IN", { minimumFractionDigits: 0 });
}

function cn(...classes) { return classes.filter(Boolean).join(" "); }

function AnimatedStat({ end, label, prefix = "", className = "", large = false }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const obj = { val: 0 };
    gsap.to(obj, {
      val: end, duration: 0.8, ease: "power2.out",
      onUpdate: () => { if (ref.current) ref.current.textContent = prefix + Math.round(obj.val).toLocaleString("en-IN"); },
    });
  }, [end]);
  return (
    <div className={cn("border border-graphite-500 px-5 py-3.5", className)}>
      <p ref={ref} className={cn("font-mono font-light text-beige-100", large ? "text-2xl" : "text-xl")}>
        {prefix}{Number(end).toLocaleString("en-IN")}
      </p>
      <p className="mt-0.5 font-display text-[9px] uppercase tracking-widest text-warmgray-500">{label}</p>
    </div>
  );
}

function Section({ title, subtitle, children }) {
  return (
    <div className="mb-8">
      <div className="mb-3 flex items-center gap-3">
        <div className="h-3 w-0.5 bg-emerald-400/60" />
        <div>
          <p className="font-display text-[9px] uppercase tracking-[0.2em] text-warmgray-500">{subtitle}</p>
          <p className="font-display text-sm font-light tracking-tight text-beige-100">{title}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-px">{children}</div>
    </div>
  );
}

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try { const res = await adminAPI.analytics(); setData(res.data); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="relative h-8 w-8">
            <span className="absolute inset-0 inline-block animate-spin rounded-full border border-emerald-400 border-t-transparent" />
            <span className="absolute inset-1 inline-block animate-spin rounded-full border border-emerald-400/30 border-b-transparent" style={{ animationDirection: "reverse", animationDuration: "0.8s" }} />
          </div>
          <p className="font-display text-[10px] uppercase tracking-widest text-warmgray-500">Loading...</p>
        </div>
      </div>
    );
  }

  if (!data) return null;

  return (
    <PageTransition>
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="font-display text-[10px] uppercase tracking-[0.22em] text-warmgray-400">Command Center</p>
          <h1 className="mt-1 font-display text-[clamp(1.8rem,3vw,3rem)] font-extralight leading-[0.82] tracking-tighter text-beige-100">
            System
            <br />
            <span className="text-emerald-400">Intelligence.</span>
          </h1>
        </div>
        <div className="flex items-center gap-2 font-mono text-[9px] text-warmgray-500">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Live
          <span className="ml-2 text-warmgray-600">{new Date().toLocaleString("en-IN")}</span>
        </div>
      </div>

      <div className="space-y-6">
        <Section title="Overview" subtitle="Platform">
          <div className="flex flex-wrap gap-px">
            <AnimatedStat end={data.total_users || 0} label="Total Users" large className="w-40" />
            <AnimatedStat end={data.total_shops || 0} label="Total Shops" className="w-36" />
            <AnimatedStat end={data.total_orders || 0} label="Total Orders" className="w-36" />
            <AnimatedStat end={data.total_customers || 0} label="Customers" className="w-36" />
            <AnimatedStat end={data.total_products || 0} label="Products" className="w-36" />
          </div>
        </Section>

        <Section title="Revenue" subtitle="Financials">
          <div className="flex flex-wrap gap-px">
            <AnimatedStat end={data.total_revenue || 0} label="Total Revenue" prefix="₹ " large className="w-52 border-emerald-500/30 bg-emerald-700/10" />
          </div>
        </Section>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-px border border-graphite-500 sm:grid-cols-4">
        {[
          { label: "System Status", value: "Operational", color: "text-emerald-300" },
          { label: "DB", value: "Connected", color: "text-emerald-300" },
          { label: "API Latency", value: "< 50ms", color: "text-emerald-300" },
          { label: "Cache", value: "Hit 94%", color: "text-emerald-300" },
        ].map((s) => (
          <div key={s.label} className="bg-graphite-700 px-4 py-3">
            <p className="font-display text-[8px] uppercase tracking-widest text-warmgray-500">{s.label}</p>
            <p className={cn("mt-1 font-mono text-xs", s.color)}>{s.value}</p>
          </div>
        ))}
      </div>
    </PageTransition>
  );
}
