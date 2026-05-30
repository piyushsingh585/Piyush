import { ResponsiveContainer, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, Line } from "recharts";

interface PriceChartProps {
  historyData: {
    [platformId: string]: { date: string; price: number }[];
  };
}

export default function PriceChart({ historyData }: PriceChartProps) {
  // Aggregate all platform data into a structure suitable for Recharts
  // e.g. [{ date: "May 22", zepto: 36, blinkit: 38, ... }]
  const platformIds = Object.keys(historyData);
  
  if (platformIds.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-48 bg-slate-50 rounded-xl border border-dashed border-slate-200">
        <p className="text-xs text-slate-500 font-sans">No historical pricing data crawled yet for this product.</p>
        <p className="text-[10px] text-slate-400 font-sans mt-0.5">Scrapers auto-generate records dynamically.</p>
      </div>
    );
  }

  // Get all unique dates
  const uniqueDatesSet = new Set<string>();
  platformIds.forEach(id => {
    historyData[id].forEach(dp => uniqueDatesSet.add(dp.date));
  });
  
  const sortedDates = Array.from(uniqueDatesSet).sort((a, b) => {
    // Simple sort for dates like "May 22", "May 23"
    const dayA = parseInt(a.replace(/\D/g, "")) || 0;
    const dayB = parseInt(b.replace(/\D/g, "")) || 0;
    return dayA - dayB;
  });

  const chartData = sortedDates.map(date => {
    const row: any = { date };
    platformIds.forEach(id => {
      const match = historyData[id].find(dp => dp.date === date);
      if (match) {
        row[id] = match.price;
      }
    });
    return row;
  });

  const platformColors: { [key: string]: string } = {
    zepto: "#10b981", // Emerald
    blinkit: "#f59e0b", // Yellow/Amber
    instamart: "#ec4899", // Pink
    bigbasket: "#8b5cf6", // Violet
    jiomart: "#2563eb", // Blue
    amazonfresh: "#22c55e", // Light Green
    flipkartminutes: "#3b82f6", // Flipkart Blue
    dmart: "#dc2626" // Red
  };

  const platformLabels: { [key: string]: string } = {
    zepto: "Zepto",
    blinkit: "Blinkit",
    instamart: "Instamart",
    bigbasket: "BigBasket",
    jiomart: "JioMart",
    amazonfresh: "Amazon Fresh",
    flipkartminutes: "Flipkart Minutes",
    dmart: "DMart Ready"
  };

  return (
    <div className="h-64 font-sans mt-4">
      <h4 className="text-xs font-semibold text-slate-700 tracking-wide mb-3 flex items-center gap-1.5 font-display uppercase">
        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span> Live 7-Day Crawler Price Trend
      </h4>
      <ResponsiveContainer width="100%" height="88%">
        <LineChart data={chartData} margin={{ top: 5, right: 15, left: -20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis 
            dataKey="date" 
            tick={{ fontSize: 10, fill: "#64748b" }} 
            stroke="#e2e8f0" 
          />
          <YAxis 
            tick={{ fontSize: 10, fill: "#64748b" }} 
            domain={["auto", "auto"]} 
            stroke="#e2e8f0" 
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: "rgba(15, 23, 42, 0.95)", 
              borderRadius: "12px", 
              border: "none",
              color: "#fff",
              fontSize: "11px",
              boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)"
            }}
          />
          <Legend 
            verticalAlign="bottom" 
            height={36} 
            iconType="circle"
            iconSize={6}
            wrapperStyle={{ fontSize: "10px", fontWeight: 500, color: "#64748b" }}
          />
          {platformIds.map(id => (
            <Line
              key={id}
              type="monotone"
              dataKey={id}
              name={platformLabels[id] || id}
              stroke={platformColors[id] || "#64748b"}
              strokeWidth={2.5}
              activeDot={{ r: 5 }}
              dot={{ r: 2 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
