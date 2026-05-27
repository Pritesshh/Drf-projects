import {
  Bar,
  BarChart as RechartsBar,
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

export default function ChartBar({
  data,
  dataKey = "value",
  xKey = "name",
  color = "#3a6b58",
  height = 240,
  layout = "vertical",
}) {
  const isVertical = layout === "vertical";

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsBar
        data={data}
        layout={layout}
        margin={{ top: 4, right: 8, bottom: 0, left: 0 }}
        barSize={10}
        barGap={4}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="#2e2e35"
          horizontal={isVertical}
          vertical={!isVertical}
        />
        {isVertical ? (
          <>
            <XAxis
              type="category"
              dataKey={xKey}
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "#4a4640",
                fontSize: 10,
                fontFamily: "Space Grotesk",
              }}
              dy={6}
            />
            <YAxis
              type="number"
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "#4a4640",
                fontSize: 10,
                fontFamily: "JetBrains Mono",
              }}
              tickFormatter={(v) => v.toLocaleString("en-IN")}
            />
          </>
        ) : (
          <>
            <XAxis
              type="number"
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "#4a4640",
                fontSize: 10,
                fontFamily: "JetBrains Mono",
              }}
              tickFormatter={(v) => v.toLocaleString("en-IN")}
            />
            <YAxis
              type="category"
              dataKey={xKey}
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "#4a4640",
                fontSize: 10,
                fontFamily: "Space Grotesk",
              }}
              width={90}
            />
          </>
        )}
        <Tooltip content={<CustomTooltip />} cursor={false} />
        <Bar
          dataKey={dataKey}
          fill={color}
          radius={[0, 2, 2, 0]}
          background={{ fill: "#1c1c21" }}
        />
      </RechartsBar>
    </ResponsiveContainer>
  );
}
