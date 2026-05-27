import {
  Area,
  AreaChart as RechartsArea,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="border border-graphite-400 bg-graphite-800 px-4 py-3">
      <p className="font-display text-[10px] uppercase tracking-widest text-warmgray-400">
        {label}
      </p>
      {payload.map((entry) => (
        <p
          key={entry.name}
          className="mt-1 font-mono text-sm tracking-tight text-beige-200"
        >
          {entry.value.toLocaleString("en-IN")}
        </p>
      ))}
    </div>
  );
}

export default function ChartArea({
  data,
  dataKey = "value",
  xKey = "name",
  color = "#3a6b58",
  gradientId = "areaGradient",
  height = 280,
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsArea data={data} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.3} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="#2e2e35"
          vertical={false}
        />
        <XAxis
          dataKey={xKey}
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#4a4640", fontSize: 10, fontFamily: "Space Grotesk" }}
          dy={8}
          interval="preserveStartEnd"
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#4a4640", fontSize: 10, fontFamily: "JetBrains Mono" }}
          dx={-4}
          tickFormatter={(v) => v.toLocaleString("en-IN")}
        />
        <Tooltip content={<CustomTooltip />} cursor={false} />
        <Area
          type="monotone"
          dataKey={dataKey}
          stroke={color}
          strokeWidth={1.5}
          fill={`url(#${gradientId})`}
          dot={false}
          activeDot={{ r: 3, fill: color, stroke: "#0f0f12", strokeWidth: 2 }}
        />
      </RechartsArea>
    </ResponsiveContainer>
  );
}
