import { mockSales } from "@/lib/mock-data";
import { DollarSign } from "lucide-react";

export default function Sales() {
  const total = mockSales.reduce((s, sale) => s + sale.totalAmount, 0);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-muted-foreground">{mockSales.length} invoices</p>
        <div className="stat-card !p-3 flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-success" />
          <span className="font-semibold">${total.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left font-medium text-muted-foreground px-4 py-3">Invoice</th>
                <th className="text-left font-medium text-muted-foreground px-4 py-3">Product</th>
                <th className="text-right font-medium text-muted-foreground px-4 py-3">Qty</th>
                <th className="text-right font-medium text-muted-foreground px-4 py-3">Price</th>
                <th className="text-right font-medium text-muted-foreground px-4 py-3">Total</th>
                <th className="text-left font-medium text-muted-foreground px-4 py-3 hidden md:table-cell">Date</th>
              </tr>
            </thead>
            <tbody>
              {mockSales.map(sale => (
                <tr key={sale.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{sale.id}</td>
                  <td className="px-4 py-3 font-medium">{sale.productName}</td>
                  <td className="px-4 py-3 text-right font-mono">{sale.quantity}</td>
                  <td className="px-4 py-3 text-right">${sale.price.toFixed(2)}</td>
                  <td className="px-4 py-3 text-right font-semibold">${sale.totalAmount.toFixed(2)}</td>
                  <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">{sale.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
