import { Settings as SettingsIcon, Bell, Shield, Palette } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function SettingsPage() {
  return (
    <div className="max-w-2xl space-y-6">
      <div className="bg-card rounded-xl border border-border p-6 space-y-4">
        <div className="flex items-center gap-3">
          <SettingsIcon className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">General Settings</h3>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>Company Name</Label>
            <span className="text-sm text-muted-foreground">StockMaster Inc.</span>
          </div>
          <div className="flex items-center justify-between">
            <Label>Currency</Label>
            <span className="text-sm text-muted-foreground">USD ($)</span>
          </div>
          <div className="flex items-center justify-between">
            <Label>Timezone</Label>
            <span className="text-sm text-muted-foreground">America/New_York</span>
          </div>
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border p-6 space-y-4">
        <div className="flex items-center gap-3">
          <Bell className="w-5 h-5 text-warning" />
          <h3 className="font-semibold">Notifications</h3>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>Low stock alerts</Label>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <Label>Out of stock alerts</Label>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <Label>Email notifications</Label>
            <Switch />
          </div>
          <div className="flex items-center justify-between">
            <Label>Sales confirmation</Label>
            <Switch defaultChecked />
          </div>
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border p-6 space-y-4">
        <div className="flex items-center gap-3">
          <Shield className="w-5 h-5 text-success" />
          <h3 className="font-semibold">Security</h3>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>Two-factor authentication</Label>
            <Switch />
          </div>
          <div className="flex items-center justify-between">
            <Label>Session timeout (minutes)</Label>
            <span className="text-sm text-muted-foreground">30</span>
          </div>
        </div>
      </div>
    </div>
  );
}
