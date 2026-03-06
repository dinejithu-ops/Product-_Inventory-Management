import { useState } from "react";
import { Plus, Edit2, Trash2 } from "lucide-react";
import { mockUsers, type User } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function UserManagement() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const handleDelete = (id: string) => setUsers(prev => prev.filter(u => u.id !== id));

  const roleBadge = (role: string) => {
    const styles: Record<string, string> = {
      Admin: "bg-primary text-primary-foreground",
      Manager: "bg-accent text-accent-foreground",
      Staff: "bg-secondary text-secondary-foreground",
    };
    return <Badge className={styles[role] || ""}>{role}</Badge>;
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-muted-foreground">{users.length} users</p>
        <Button><Plus className="w-4 h-4 mr-2" />Add User</Button>
      </div>

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left font-medium text-muted-foreground px-4 py-3">Name</th>
                <th className="text-left font-medium text-muted-foreground px-4 py-3">Email</th>
                <th className="text-center font-medium text-muted-foreground px-4 py-3">Role</th>
                <th className="text-center font-medium text-muted-foreground px-4 py-3">Status</th>
                <th className="text-right font-medium text-muted-foreground px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-medium">{u.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{u.email}</td>
                  <td className="px-4 py-3 text-center">{roleBadge(u.role)}</td>
                  <td className="px-4 py-3 text-center">
                    <Badge variant={u.status === "Active" ? "default" : "secondary"} className={u.status === "Active" ? "bg-success text-success-foreground" : ""}>
                      {u.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground"><Edit2 className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(u.id)} className="p-1.5 rounded-lg hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
