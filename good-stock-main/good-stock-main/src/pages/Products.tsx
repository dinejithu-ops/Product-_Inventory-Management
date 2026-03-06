import { useState } from "react";
import { Search, Plus, Edit2, Trash2, Eye } from "lucide-react";
import { mockProducts, type Product } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

function StockBadge({ quantity, minStock }: { quantity: number; minStock: number }) {
  if (quantity === 0) return <Badge variant="destructive">Out of Stock</Badge>;
  if (quantity <= minStock) return <Badge className="bg-warning text-warning-foreground hover:bg-warning/90">Low Stock</Badge>;
  return <Badge className="bg-success text-success-foreground hover:bg-success/90">In Stock</Badge>;
}

export default function Products() {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [viewProduct, setViewProduct] = useState<Product | null>(null);
  const [editProduct, setEditProduct] = useState<Product | null>(null);

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase()) ||
    p.barcode.includes(search)
  );

  const handleDelete = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search products, categories, barcodes..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button onClick={() => { setEditProduct(null); setDialogOpen(true); }}>
          <Plus className="w-4 h-4 mr-2" />
          Add Product
        </Button>
      </div>

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left font-medium text-muted-foreground px-4 py-3">Product</th>
                <th className="text-left font-medium text-muted-foreground px-4 py-3 hidden md:table-cell">Category</th>
                <th className="text-left font-medium text-muted-foreground px-4 py-3 hidden lg:table-cell">Brand</th>
                <th className="text-right font-medium text-muted-foreground px-4 py-3">Price</th>
                <th className="text-right font-medium text-muted-foreground px-4 py-3">Qty</th>
                <th className="text-center font-medium text-muted-foreground px-4 py-3">Status</th>
                <th className="text-right font-medium text-muted-foreground px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(product => (
                <tr key={product.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-medium">{product.name}</p>
                      <p className="text-xs text-muted-foreground">{product.id}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell text-muted-foreground">{product.category}</td>
                  <td className="px-4 py-3 hidden lg:table-cell text-muted-foreground">{product.brand}</td>
                  <td className="px-4 py-3 text-right font-medium">${product.price.toFixed(2)}</td>
                  <td className="px-4 py-3 text-right font-mono">{product.quantity}</td>
                  <td className="px-4 py-3 text-center">
                    <StockBadge quantity={product.quantity} minStock={product.minStock} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => setViewProduct(product)} className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button onClick={() => { setEditProduct(product); setDialogOpen(true); }} className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(product.id)} className="p-1.5 rounded-lg hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="text-center py-8 text-muted-foreground">No products found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* View dialog */}
      <Dialog open={!!viewProduct} onOpenChange={() => setViewProduct(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{viewProduct?.name}</DialogTitle>
            <DialogDescription>Product details for {viewProduct?.id}</DialogDescription>
          </DialogHeader>
          {viewProduct && (
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div><span className="text-muted-foreground">Category:</span> <span className="font-medium ml-1">{viewProduct.category}</span></div>
              <div><span className="text-muted-foreground">Brand:</span> <span className="font-medium ml-1">{viewProduct.brand}</span></div>
              <div><span className="text-muted-foreground">Supplier:</span> <span className="font-medium ml-1">{viewProduct.supplier}</span></div>
              <div><span className="text-muted-foreground">Price:</span> <span className="font-medium ml-1">${viewProduct.price.toFixed(2)}</span></div>
              <div><span className="text-muted-foreground">Quantity:</span> <span className="font-medium ml-1">{viewProduct.quantity}</span></div>
              <div><span className="text-muted-foreground">Min Stock:</span> <span className="font-medium ml-1">{viewProduct.minStock}</span></div>
              <div><span className="text-muted-foreground">Barcode:</span> <span className="font-mono ml-1">{viewProduct.barcode}</span></div>
              <div><span className="text-muted-foreground">Added:</span> <span className="font-medium ml-1">{viewProduct.createdAt}</span></div>
              <div className="col-span-2"><span className="text-muted-foreground">Description:</span> <span className="ml-1">{viewProduct.description}</span></div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Add/Edit dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editProduct ? "Edit Product" : "Add New Product"}</DialogTitle>
            <DialogDescription>{editProduct ? "Update product information" : "Fill in the product details"}</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Product Name</Label>
              <Input defaultValue={editProduct?.name} placeholder="Product name" />
            </div>
            <div className="space-y-1.5">
              <Label>Category</Label>
              <Input defaultValue={editProduct?.category} placeholder="Category" />
            </div>
            <div className="space-y-1.5">
              <Label>Brand</Label>
              <Input defaultValue={editProduct?.brand} placeholder="Brand" />
            </div>
            <div className="space-y-1.5">
              <Label>Price</Label>
              <Input type="number" defaultValue={editProduct?.price} placeholder="0.00" />
            </div>
            <div className="space-y-1.5">
              <Label>Quantity</Label>
              <Input type="number" defaultValue={editProduct?.quantity} placeholder="0" />
            </div>
            <div className="space-y-1.5">
              <Label>Min Stock Level</Label>
              <Input type="number" defaultValue={editProduct?.minStock} placeholder="0" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={() => setDialogOpen(false)}>{editProduct ? "Update" : "Add"} Product</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
