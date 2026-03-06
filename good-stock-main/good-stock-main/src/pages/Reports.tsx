import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";
import { mockProducts, salesChartData, mockCategories } from "@/lib/mock-data";

const categoryData = mockCategories.map(c => ({ name: c.name, value: c.productCount })).filter(c => c.value > 0);
const COLORS = ["hsl(var(--primary))", "hsl(var(--success))", "hsl(var(--accent))", "hsl(var(--warning))", "hsl(var(--info))"];

export default function Reports() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="text-base font-semibold mb-4">Monthly Sales Overview</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={salesChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
              <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
              <Bar dataKey="sales" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="text-base font-semibold mb-4">Products by Category</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" outerRadius={100} dataKey="value" label={({ name, value }) => `${name} (${value})`}>
                {categoryData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Low stock report */}
      <div className="bg-card rounded-xl border border-border p-6">
        <h3 className="text-base font-semibold mb-4">Low Stock Report</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left font-medium text-muted-foreground px-4 py-3">Product</th>
                <th className="text-right font-medium text-muted-foreground px-4 py-3">Current Stock</th>
                <th className="text-right font-medium text-muted-foreground px-4 py-3">Min Stock</th>
                <th className="text-right font-medium text-muted-foreground px-4 py-3">Deficit</th>
              </tr>
            </thead>
            <tbody>
              {mockProducts.filter(p => p.quantity <= p.minStock).map(p => (
                <tr key={p.id} className="border-b border-border last:border-0">
                  <td className="px-4 py-3 font-medium">{p.name}</td>
                  <td className="px-4 py-3 text-right font-mono">{p.quantity}</td>
                  <td className="px-4 py-3 text-right font-mono">{p.minStock}</td>
                  <td className="px-4 py-3 text-right font-mono font-semibold text-destructive">{p.quantity - p.minStock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
