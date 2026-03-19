import { useState } from "react";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import { Switch } from "@heroui/switch";
import { Tabs, Tab } from "@heroui/tabs";
import { Divider } from "@heroui/divider";
import { Avatar } from "@heroui/avatar";
import { useTheme } from "@heroui/use-theme";
import { Save, Upload, Moon, Sun, Bell, Mail, Shield, Smartphone } from "lucide-react";

import PageHeader from "@/components/PageHeader";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    marketing: false,
    security: true,
    updates: true,
  });

  return (
    <div className="space-y-6">
      <PageHeader
        description="Manage your account preferences"
        title="Settings"
      />

      <Tabs
        aria-label="Settings tabs"
        classNames={{
          tabList: "gap-4 rounded-sm",
          cursor: "rounded-sm",
          tab: "text-sm",
        }}
        color="success"
        variant="underlined"
      >
        {/* Profile Tab */}
        <Tab key="profile" title="Profile">
          <Card className="border border-divider rounded-sm mt-4">
            <CardHeader className="px-6 pt-6 pb-2">
              <h3 className="text-sm font-semibold text-foreground">Profile Information</h3>
            </CardHeader>
            <CardBody className="px-6 pb-6 space-y-6">
              {/* Avatar */}
              <div className="flex items-center gap-4">
                <Avatar
                  className="w-16 h-16"
                  name="Admin"
                  src="https://i.pravatar.cc/150?u=admin"
                />
                <div>
                  <Button
                    className="rounded-sm font-medium"
                    size="sm"
                    startContent={<Upload size={14} />}
                    variant="flat"
                  >
                    Change Avatar
                  </Button>
                  <p className="text-xs text-default-400 mt-1">JPG, PNG max 2MB</p>
                </div>
              </div>

              <Divider />

              {/* Form */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  classNames={{ inputWrapper: "rounded-sm" }}
                  defaultValue="Admin"
                  label="First Name"
                  size="sm"
                  variant="bordered"
                />
                <Input
                  classNames={{ inputWrapper: "rounded-sm" }}
                  defaultValue="User"
                  label="Last Name"
                  size="sm"
                  variant="bordered"
                />
                <Input
                  className="sm:col-span-2"
                  classNames={{ inputWrapper: "rounded-sm" }}
                  defaultValue="admin@example.com"
                  label="Email"
                  size="sm"
                  type="email"
                  variant="bordered"
                />
                <Input
                  className="sm:col-span-2"
                  classNames={{ inputWrapper: "rounded-sm" }}
                  defaultValue="Full-stack developer passionate about building great products."
                  label="Bio"
                  size="sm"
                  variant="bordered"
                />
              </div>

              <div className="flex justify-end">
                <Button
                  className="rounded-sm font-medium"
                  color="success"
                  size="sm"
                  startContent={<Save size={14} />}
                >
                  Save Changes
                </Button>
              </div>
            </CardBody>
          </Card>
        </Tab>

        {/* Appearance Tab */}
        <Tab key="appearance" title="Appearance">
          <Card className="border border-divider rounded-sm mt-4">
            <CardHeader className="px-6 pt-6 pb-2">
              <h3 className="text-sm font-semibold text-foreground">Theme</h3>
            </CardHeader>
            <CardBody className="px-6 pb-6 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {theme === "dark" ? (
                    <Moon className="text-success" size={20} />
                  ) : (
                    <Sun className="text-success" size={20} />
                  )}
                  <div>
                    <p className="text-sm font-medium">Dark Mode</p>
                    <p className="text-xs text-default-400">
                      Switch between light and dark themes
                    </p>
                  </div>
                </div>
                <Switch
                  color="success"
                  isSelected={theme === "dark"}
                  size="sm"
                  onValueChange={(val) => setTheme(val ? "dark" : "light")}
                />
              </div>
              <Divider />
              <div>
                <p className="text-sm font-medium mb-3">Color Scheme</p>
                <div className="flex gap-3">
                  {[
                    { color: "#10b981", label: "Emerald" },
                    { color: "#3b82f6", label: "Blue" },
                    { color: "#f59e0b", label: "Amber" },
                    { color: "#ef4444", label: "Red" },
                    { color: "#ec4899", label: "Pink" },
                  ].map((scheme) => (
                    <button
                      key={scheme.label}
                      className="w-8 h-8 rounded-sm border-2 border-transparent hover:border-foreground transition-all duration-200 hover:scale-110"
                      style={{ backgroundColor: scheme.color }}
                      title={scheme.label}
                      type="button"
                    />
                  ))}
                </div>
              </div>
            </CardBody>
          </Card>
        </Tab>

        {/* Notifications Tab */}
        <Tab key="notifications" title="Notifications">
          <Card className="border border-divider rounded-sm mt-4">
            <CardHeader className="px-6 pt-6 pb-2">
              <h3 className="text-sm font-semibold text-foreground">Notification Preferences</h3>
            </CardHeader>
            <CardBody className="px-6 pb-6 space-y-4">
              {[
                {
                  key: "email" as const,
                  icon: Mail,
                  label: "Email Notifications",
                  desc: "Receive notifications via email",
                },
                {
                  key: "push" as const,
                  icon: Smartphone,
                  label: "Push Notifications",
                  desc: "Receive push notifications on your device",
                },
                {
                  key: "marketing" as const,
                  icon: Bell,
                  label: "Marketing",
                  desc: "Receive marketing and promotional emails",
                },
                {
                  key: "security" as const,
                  icon: Shield,
                  label: "Security Alerts",
                  desc: "Get notified about security events",
                },
                {
                  key: "updates" as const,
                  icon: Bell,
                  label: "Product Updates",
                  desc: "Stay informed about new features and updates",
                },
              ].map((item) => (
                <div key={item.key}>
                  <div className="flex items-center justify-between py-2">
                    <div className="flex items-center gap-3">
                      <item.icon className="text-default-400" size={18} />
                      <div>
                        <p className="text-sm font-medium">{item.label}</p>
                        <p className="text-xs text-default-400">{item.desc}</p>
                      </div>
                    </div>
                    <Switch
                      color="success"
                      isSelected={notifications[item.key]}
                      size="sm"
                      onValueChange={(val) =>
                        setNotifications((prev) => ({ ...prev, [item.key]: val }))
                      }
                    />
                  </div>
                  <Divider />
                </div>
              ))}
            </CardBody>
          </Card>
        </Tab>
      </Tabs>
    </div>
  );
}
