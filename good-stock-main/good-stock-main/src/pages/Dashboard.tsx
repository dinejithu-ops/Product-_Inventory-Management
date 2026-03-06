import {
  Package, AlertTriangle, XCircle, DollarSign,
  TrendingUp, TrendingDown, ArrowUpRight
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line, Legend, Cell
} from "recharts";
import {
  dashboardStats, salesChartData, stockLevelData, mockStockActivities
} from "@/lib/mock-data";

function StatCard({ title, value, icon: Icon, trend, trendValue, variant }: {
  title: string;
  value: string | number;
  icon: React.ElementType;
  trend?: "up" | "down";
  trendValue?: string;
  variant: "primary" | "warning" | "destructive" | "success";
}) {
  const colors = {
    primary: "bg-primary/10 text-primary",
    warning: "bg-warning/10 text-warning",
    destructive: "bg-destructive/10 text-destructive",
    success: "bg-success/10 text-success",
  };

  return (
    <div className="stat-card animate-fade-in">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground font-medium">{title}</p>
          <p className="text-2xl font-bold mt-1">{value}</p>
          {trendValue && (
            <div className="flex items-center gap-1 mt-2">
              {trend === "up" ? (
                <TrendingUp className="w-3.5 h-3.5 text-success" />
              ) : (
                <TrendingDown className="w-3.5 h-3.5 text-destructive" />
              )}
              <span className={`text-xs font-medium ${trend === "up" ? "text-success" : "text-destructive"}`}>
                {trendValue}
              </span>
              <span className="text-xs text-muted-foreground">vs last month</span>
            </div>
          )}
        </div>
        <div className={`p-3 rounded-xl ${colors[variant]}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Products" value={dashboardStats.totalProducts} icon={Package} variant="primary" trend="up" trendValue="+12%" />
        <StatCard title="Low Stock" value={dashboardStats.lowStockProducts} icon={AlertTriangle} variant="warning" trend="up" trendValue="+2" />
        <StatCard title="Out of Stock" value={dashboardStats.outOfStockProducts} icon={XCircle} variant="destructive" />
        <StatCard title="Total Sales" value={`$${dashboardStats.totalSales.toLocaleString("en-US", { minimumFractionDigits: 2 })}`} icon={DollarSign} variant="success" trend="up" trendValue="+8.5%" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales & Purchases chart */}
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="text-base font-semibold mb-4">Sales vs Purchases</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={salesChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  fontSize: 13,
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="sales" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="purchases" stroke="hsl(var(--accent))" strokeWidth={2.5} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Stock levels */}
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="text-base font-semibold mb-4">Stock Levels</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={stockLevelData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis type="number" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
              <YAxis dataKey="name" type="category" width={90} tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  fontSize: 13,
                }}
              />
              <Bar dataKey="stock" radius={[0, 4, 4, 0]}>
                {stockLevelData.map((entry, i) => (
                  <Cell
                    key={i}
                    fill={entry.stock === 0 ? "hsl(var(--destructive))" : entry.stock <= entry.min ? "hsl(var(--warning))" : "hsl(var(--primary))"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent activity */}
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="text-base font-semibold mb-4">Recent Inventory Activity</h3>
          <div className="space-y-3">
            {mockStockActivities.map(activity => (
              <div key={activity.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.type === "Stock In" ? "bg-success" : activity.type === "Stock Out" ? "bg-destructive" : "bg-warning"
                  }`} />
                  <div>
                    <p className="text-sm font-medium">{activity.productName}</p>
                    <p className="text-xs text-muted-foreground">{activity.date} · {activity.user}</p>
                  </div>
                </div>
                <span className={`text-sm font-semibold ${
                  activity.type === "Stock In" ? "text-success" : "text-destructive"
                }`}>
                  {activity.type === "Stock In" ? "+" : "-"}{Math.abs(activity.quantity)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Inventory alerts */}
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="text-base font-semibold mb-4">Inventory Alerts</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 rounded-lg bg-destructive/5 border border-destructive/20">
              <XCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium">Organic Green Tea is out of stock</p>
                <p className="text-xs text-muted-foreground mt-0.5">Last restocked on March 2, 2026</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-warning/5 border border-warning/20">
              <AlertTriangle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium">A4 Paper Pack 500 is below minimum stock</p>
                <p className="text-xs text-muted-foreground mt-0.5">Current: 3 / Min: 20</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-warning/5 border border-warning/20">
              <AlertTriangle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium">Standing Desk is below minimum stock</p>
                <p className="text-xs text-muted-foreground mt-0.5">Current: 4 / Min: 5</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-success/5 border border-success/20">
              <ArrowUpRight className="w-5 h-5 text-success shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium">New purchase order PO-003 received</p>
                <p className="text-xs text-muted-foreground mt-0.5">30 units of Organic Green Tea from FreshMart</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
