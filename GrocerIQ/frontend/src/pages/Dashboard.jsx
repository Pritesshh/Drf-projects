import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import Badge from "../components/ui/Badge";
import Card from "../components/ui/Card";
import PageTransition from "../components/ui/PageTransition";
import AnimatedCounter from "../components/ui/AnimatedCounter";
import { ChartArea, ChartBar } from "../components/charts";

gsap.registerPlugin(ScrollTrigger);

const dailySales = [
  { day: "Mon", revenue: 32400 }, { day: "Tue", revenue: 28900 },
  { day: "Wed", revenue: 35600 }, { day: "Thu", revenue: 41200 },
  { day: "Fri", revenue: 38700 }, { day: "Sat", revenue: 52300 },
  { day: "Sun", revenue: 46100 },
];

const topProducts = [
  { name: "Basmati Rice 5kg", units: 48 }, { name: "Fortune Oil 1L", units: 36 },
  { name: "Tata Salt 1kg", units: 31 }, { name: "Amul Butter", units: 27 },
  { name: "Red Label Tea", units: 22 }, { name: "Patanjali Atta", units: 19 },
];

const lowStockItems = [
  { product: "Sunflower Oil 5L", stock: 3, threshold: 10, severity: "danger" },
  { product: "Moong Dal 1kg", stock: 5, threshold: 15, severity: "warning" },
  { product: "Sugar 1kg", stock: 8, threshold: 20, severity: "warning" },
  { product: "Toor Dal 1kg", stock: 2, threshold: 12, severity: "danger" },
  { product: "Ghee 1L", stock: 4, threshold: 8, severity: "warning" },
  { product: "Wheat Flour 5kg", stock: 6, threshold: 10, severity: "accent" },
];

const transactions = [
  { id: "#TXN-0421", customer: "Priya Sharma", items: 3, total: 1280, status: "delivered" },
  { id: "#TXN-0420", customer: "Rahul Verma", items: 7, total: 3450, status: "processing" },
  { id: "#TXN-0419", customer: "Anita Gupta", items: 1, total: 180, status: "pending" },
  { id: "#TXN-0418", customer: "Vikram Patel", items: 5, total: 2150, status: "processing" },
  { id: "#TXN-0417", customer: "Sneha Kapoor", items: 2, total: 640, status: "delivered" },
  { id: "#TXN-0416", customer: "Arun Mehta", items: 9, total: 4820, status: "delivered" },
  { id: "#TXN-0415", customer: "Divya Nair", items: 4, total: 1960, status: "pending" },
];

const statusVariant = { delivered: "success", processing: "accent", pending: "warning" };

const insights = [
  { label: "Revenue Today", value: 284500, prefix: "₹ ", suffix: "" },
  { label: "Orders Today", value: 147, prefix: "", suffix: "" },
  { label: "Avg Order Value", value: 1936, prefix: "₹ ", suffix: "" },
];

function HeroHeader() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(ref.current, { opacity: 0, y: 32, duration: 0.8, ease: "power3.out" });
    }, ref);
    return () => ctx.revert();
  }, []);

  const now = new Date();
  const dateStr = now.toLocaleDateString("en-IN", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });

  return (
    <div ref={ref} className="mb-10 flex items-end justify-between">
      <div>
        <p className="font-display text-[10px] uppercase tracking-[0.22em] text-warmgray-400">
          Store Performance
        </p>
        <h1 className="mt-1 font-display text-[clamp(2rem,4vw,3.2rem)] font-extralight leading-[0.82] tracking-tighter text-beige-100">
          Today&apos;s
          <br />
          <span className="text-emerald-400">Overview.</span>
        </h1>
      </div>
      <div className="hidden text-right md:block">
        <p className="font-mono text-[10px] uppercase tracking-widest text-warmgray-500">{dateStr}</p>
        <p className="mt-0.5 flex items-center justify-end gap-1.5 font-mono text-[10px] text-warmgray-500">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          System Online
        </p>
      </div>
    </div>
  );
}

function KpiBand() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".kpi-card");
      gsap.fromTo(cards,
        { opacity: 0, y: 32, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.08, ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 88%" },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="mb-8 grid grid-cols-12 gap-2.5">
      <Card variant="elevated" noise hover className="kpi-card col-span-12 flex flex-col justify-between p-6 md:col-span-5">
        <p className="font-display text-[10px] uppercase tracking-[0.22em] text-warmgray-400">Revenue Today</p>
        <p className="mt-2 font-display text-[clamp(2rem,3.5vw,3.2rem)] font-extralight leading-none tracking-tighter text-beige-100">
          <AnimatedCounter end={284500} prefix="₹ " duration={2} />
        </p>
        <div className="mt-4 flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span className="font-mono text-[10px] text-emerald-400">+12.4%</span>
          <span className="font-display text-[10px] uppercase tracking-wider text-warmgray-500">vs yesterday</span>
        </div>
      </Card>

      <Card variant="elevated" noise hover className="kpi-card col-span-6 flex flex-col justify-between p-5 md:col-span-2">
        <p className="font-display text-[10px] uppercase tracking-[0.2em] text-warmgray-400">Orders</p>
        <p className="mt-2 font-display text-3xl font-extralight leading-none tracking-tighter text-beige-100">
          <AnimatedCounter end={147} duration={1.4} />
        </p>
        <span className="mt-3 font-mono text-[10px] text-emerald-400">+8</span>
      </Card>

      <Card variant="elevated" noise hover className="kpi-card col-span-6 flex flex-col justify-between p-5 md:col-span-2">
        <p className="font-display text-[10px] uppercase tracking-[0.2em] text-warmgray-400">Avg. Value</p>
        <p className="mt-2 font-display text-3xl font-extralight leading-none tracking-tighter text-beige-100">
          <AnimatedCounter end={1936} prefix="₹ " duration={1.6} />
        </p>
        <span className="mt-3 font-mono text-[10px] text-warmgray-400">Stable</span>
      </Card>

      <Card variant="elevated" noise hover className="kpi-card col-span-6 flex flex-col justify-between p-5 md:col-span-2">
        <p className="font-display text-[10px] uppercase tracking-[0.2em] text-warmgray-400">Products Sold</p>
        <p className="mt-2 font-display text-3xl font-extralight leading-none tracking-tighter text-beige-100">
          <AnimatedCounter end={892} duration={1.2} />
        </p>
        <span className="mt-3 font-mono text-[10px] text-emerald-400">+32</span>
      </Card>

      <Card variant="default" hover className="kpi-card col-span-6 border border-warning-500/30 bg-warning-600/20 p-5 md:col-span-1">
        <p className="font-display text-[10px] uppercase tracking-[0.2em] text-warning-300">Low Stock</p>
        <p className="mt-2 font-display text-3xl font-extralight leading-none tracking-tighter text-warning-200">
          <AnimatedCounter end={6} duration={1} />
        </p>
        <span className="mt-3 font-mono text-[10px] text-warning-400">Needs attention</span>
      </Card>
    </div>
  );
}

function SectionWrapper({ children, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(ref.current, { opacity: 0, y: 28, duration: 0.7, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 85%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return <div ref={ref} className={className}>{children}</div>;
}

function SalesAnalytics() {
  return (
    <SectionWrapper className="mb-8 grid grid-cols-12 gap-2.5">
      <Card variant="elevated" className="col-span-12 md:col-span-8">
        <div className="border-b border-graphite-500 px-6 py-4">
          <p className="font-display text-[10px] uppercase tracking-[0.22em] text-warmgray-400">Daily Sales</p>
          <p className="mt-0.5 font-display text-lg font-extralight tracking-tight text-beige-100">This Week</p>
        </div>
        <div className="px-4 pb-4 pt-6">
          <ChartArea data={dailySales} dataKey="revenue" xKey="day" color="#3a6b58" height={260} />
        </div>
      </Card>

      <Card variant="elevated" className="col-span-12 md:col-span-4">
        <div className="border-b border-graphite-500 px-5 py-4">
          <p className="font-display text-[10px] uppercase tracking-[0.22em] text-warmgray-400">Inventory</p>
          <p className="mt-0.5 font-display text-lg font-extralight tracking-tight text-beige-100">Low Stock Alerts</p>
        </div>
        <div className="divide-y divide-graphite-500">
          {lowStockItems.map((item) => (
            <div key={item.product} className="flex items-center justify-between px-5 py-3 transition-colors hover:bg-graphite-600/60">
              <div>
                <p className="font-display text-sm font-medium text-beige-200">{item.product}</p>
                <p className="font-mono text-[10px] text-warmgray-400">Stock: {item.stock} / Threshold: {item.threshold}</p>
              </div>
              <Badge variant={item.severity}>{item.stock} left</Badge>
            </div>
          ))}
        </div>
      </Card>
    </SectionWrapper>
  );
}

function TransactionsAndProducts() {
  return (
    <SectionWrapper className="mb-8 grid grid-cols-12 gap-2.5">
      <Card variant="elevated" className="col-span-12 md:col-span-7">
        <div className="border-b border-graphite-500 px-5 py-4">
          <p className="font-display text-[10px] uppercase tracking-[0.22em] text-warmgray-400">Transactions</p>
          <p className="mt-0.5 font-display text-lg font-extralight tracking-tight text-beige-100">Recent Activity</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-graphite-400 bg-graphite-600/50">
                {["ID", "Customer", "Items", "Total", "Status"].map((h) => (
                  <th key={h} className="px-5 py-3 text-left font-display text-[10px] font-medium uppercase tracking-widest text-warmgray-400">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {transactions.map((txn) => (
                <tr key={txn.id} className="border-b border-graphite-500 transition-colors hover:bg-graphite-600/60">
                  <td className="px-5 py-3 font-mono text-xs tracking-tight text-beige-200">{txn.id}</td>
                  <td className="px-5 py-3 font-display text-sm text-beige-200">{txn.customer}</td>
                  <td className="px-5 py-3 font-mono text-xs text-warmgray-200">{txn.items}</td>
                  <td className="px-5 py-3 font-mono text-xs text-beige-200">{txn.total.toLocaleString("en-IN")}</td>
                  <td className="px-5 py-3"><Badge variant={statusVariant[txn.status]}>{txn.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card variant="elevated" className="col-span-12 md:col-span-5">
        <div className="border-b border-graphite-500 px-5 py-4">
          <p className="font-display text-[10px] uppercase tracking-[0.22em] text-warmgray-400">Movement</p>
          <p className="mt-0.5 font-display text-lg font-extralight tracking-tight text-beige-100">Top Products Today</p>
        </div>
        <div className="px-2 pb-2 pt-6">
          <ChartBar data={topProducts} dataKey="units" xKey="name" color="#3a6b58" layout="horizontal" height={260} />
        </div>
      </Card>
    </SectionWrapper>
  );
}

function SmartInsights() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".insight-card");
      gsap.fromTo(cards,
        { opacity: 0, y: 24, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.1, ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 85%" },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref}>
      <div className="mb-5">
        <p className="font-display text-[10px] uppercase tracking-[0.22em] text-warmgray-400">Intelligence</p>
        <p className="mt-0.5 font-display text-lg font-extralight tracking-tight text-beige-100">Smart Insights</p>
      </div>

      <div className="grid grid-cols-12 gap-2.5">
        {insights.map((item, i) => (
          <motion.div
            key={item.label}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className={`insight-card col-span-12 border p-6 md:col-span-4 ${
              i === 0
                ? "border-emerald-400/20 bg-emerald-700/10"
                : "border-graphite-500 bg-graphite-800"
            }`}
          >
            <p className="font-display text-[10px] uppercase tracking-[0.22em] text-warmgray-400">{item.label}</p>
            <p className="mt-3 font-display text-[clamp(2rem,2.5vw,2.8rem)] font-extralight leading-none tracking-tighter text-beige-100">
              <AnimatedCounter end={item.value} prefix={item.prefix} suffix={item.suffix} duration={1.8} />
            </p>
            <div className="mt-4 h-px w-12 bg-emerald-400/40" />
            <p className="mt-3 font-display text-[11px] uppercase tracking-wider text-warmgray-400">
              {i === 0 ? "Up 12.4% from yesterday" : i === 1 ? "8 more than yesterday" : "Consistent performance"}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <PageTransition>
      <HeroHeader />
      <KpiBand />
      <SalesAnalytics />
      <TransactionsAndProducts />
      <SmartInsights />
    </PageTransition>
  );
}