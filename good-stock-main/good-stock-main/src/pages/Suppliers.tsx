import { useState } from "react";
import { Plus, Edit2, Trash2, Phone, Mail, Building2 } from "lucide-react";
import { mockSuppliers, type Supplier } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription
} from "@/components/ui/dialog";

export default function Suppliers() {
  const [suppliers, setSuppliers] = useState<Supplier[]>(mockSuppliers);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editSup, setEditSup] = useState<Supplier | null>(null);

  const handleDelete = (id: string) => setSuppliers(prev => prev.filter(s => s.id !== id));

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-muted-foreground">{suppliers.length} suppliers</p>
        <Button onClick={() => { setEditSup(null); setDialogOpen(true); }}>
          <Plus className="w-4 h-4 mr-2" />Add Supplier
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {suppliers.map(sup => (
          <div key={sup.id} className="stat-card animate-fade-in">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold">{sup.name}</h3>
                <div className="flex items-center gap-1.5 mt-1 text-sm text-muted-foreground">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>{sup.company}</span>
                </div>
              </div>
              <div className="flex gap-1">
                <button onClick={() => { setEditSup(sup); setDialogOpen(true); }} className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground"><Edit2 className="w-4 h-4" /></button>
                <button onClick={() => handleDelete(sup.id)} className="p-1.5 rounded-lg hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-border space-y-1.5 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground"><Phone className="w-3.5 h-3.5" />{sup.phone}</div>
              <div className="flex items-center gap-2 text-muted-foreground"><Mail className="w-3.5 h-3.5" />{sup.email}</div>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editSup ? "Edit Supplier" : "Add Supplier"}</DialogTitle>
            <DialogDescription>{editSup ? "Update supplier info" : "Add a new supplier"}</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5"><Label>Name</Label><Input defaultValue={editSup?.name} placeholder="Contact name" /></div>
            <div className="space-y-1.5"><Label>Company</Label><Input defaultValue={editSup?.company} placeholder="Company name" /></div>
            <div className="space-y-1.5"><Label>Phone</Label><Input defaultValue={editSup?.phone} placeholder="+1-555-0000" /></div>
            <div className="space-y-1.5"><Label>Email</Label><Input defaultValue={editSup?.email} placeholder="email@company.com" /></div>
            <div className="col-span-2 space-y-1.5"><Label>Address</Label><Input defaultValue={editSup?.address} placeholder="Full address" /></div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={() => setDialogOpen(false)}>{editSup ? "Update" : "Add"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
