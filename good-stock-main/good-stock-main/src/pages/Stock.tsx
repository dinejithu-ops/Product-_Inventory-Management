import { mockStockActivities } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";

export default function Stock() {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-muted-foreground">Track all inventory movements</p>
      </div>

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left font-medium text-muted-foreground px-4 py-3">ID</th>
                <th className="text-left font-medium text-muted-foreground px-4 py-3">Product</th>
                <th className="text-left font-medium text-muted-foreground px-4 py-3">Type</th>
                <th className="text-right font-medium text-muted-foreground px-4 py-3">Quantity</th>
                <th className="text-left font-medium text-muted-foreground px-4 py-3 hidden md:table-cell">Date</th>
                <th className="text-left font-medium text-muted-foreground px-4 py-3 hidden md:table-cell">User</th>
              </tr>
            </thead>
            <tbody>
              {mockStockActivities.map(a => (
                <tr key={a.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 text-muted-foreground font-mono text-xs">{a.id}</td>
                  <td className="px-4 py-3 font-medium">{a.productName}</td>
                  <td className="px-4 py-3">
                    <Badge variant={a.type === "Stock In" ? "default" : a.type === "Stock Out" ? "destructive" : "secondary"} className={a.type === "Stock In" ? "bg-success text-success-foreground hover:bg-success/90" : ""}>
                      {a.type}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-semibold">{Math.abs(a.quantity)}</td>
                  <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">{a.date}</td>
                  <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">{a.user}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
