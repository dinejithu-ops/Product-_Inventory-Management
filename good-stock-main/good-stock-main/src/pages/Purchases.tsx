import { mockPurchases } from "@/lib/mock-data";

export default function Purchases() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">{mockPurchases.length} purchase orders</p>

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left font-medium text-muted-foreground px-4 py-3">PO ID</th>
                <th className="text-left font-medium text-muted-foreground px-4 py-3">Product</th>
                <th className="text-left font-medium text-muted-foreground px-4 py-3 hidden md:table-cell">Supplier</th>
                <th className="text-right font-medium text-muted-foreground px-4 py-3">Qty</th>
                <th className="text-right font-medium text-muted-foreground px-4 py-3">Price</th>
                <th className="text-left font-medium text-muted-foreground px-4 py-3 hidden md:table-cell">Date</th>
              </tr>
            </thead>
            <tbody>
              {mockPurchases.map(po => (
                <tr key={po.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{po.id}</td>
                  <td className="px-4 py-3 font-medium">{po.productName}</td>
                  <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">{po.supplierName}</td>
                  <td className="px-4 py-3 text-right font-mono">{po.quantity}</td>
                  <td className="px-4 py-3 text-right">${po.purchasePrice.toFixed(2)}</td>
                  <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">{po.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
