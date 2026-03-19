import { useLocation, Link } from "react-router-dom";
import { Tooltip } from "@heroui/tooltip";
import {
  LayoutDashboard,
  Users,
  Package,
  ShoppingCart,
  Settings,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Search,
  Bell,
} from "lucide-react";
import { Avatar } from "@heroui/avatar";
import { Badge } from "@heroui/badge";
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import clsx from "clsx";

import { ThemeSwitch } from "@/components/theme-switch";
import { useSidebarStore } from "@/stores/sidebarStore";

const navItems = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Users", href: "/users", icon: Users },
  { label: "Products", href: "/products", icon: Package },
  { label: "Orders", href: "/orders", icon: ShoppingCart },
  { label: "Settings", href: "/settings", icon: Settings },
];

function Sidebar() {
  const { isCollapsed, toggle } = useSidebarStore();
  const location = useLocation();

  return (
    <aside
      className={clsx(
        "hidden lg:flex flex-col h-screen bg-content1 border-r border-divider transition-all duration-300 ease-out fixed left-0 top-0 z-40",
        isCollapsed ? "w-[68px]" : "w-[240px]",
      )}
    >
      {/* Logo */}
      <div
        className={clsx(
          "flex items-center h-16 border-b border-divider px-4",
          isCollapsed ? "justify-center" : "justify-between",
        )}
      >
        {!isCollapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-sm bg-success flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="font-semibold text-foreground text-lg tracking-tight">
              Admin
            </span>
          </div>
        )}
        {isCollapsed && (
          <div className="w-8 h-8 rounded-sm bg-success flex items-center justify-center">
            <span className="text-white font-bold text-sm">A</span>
          </div>
        )}
      </div>

      {/* Nav Items */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.href;
          const Icon = item.icon;
          const linkContent = (
            <Link
              key={item.href}
              className={clsx(
                "flex items-center gap-3 px-3 py-2.5 rounded-sm transition-all duration-200 group",
                isActive
                  ? "bg-success/15 text-success font-medium"
                  : "text-default-500 hover:text-foreground hover:bg-default-100",
                isCollapsed && "justify-center px-0",
              )}
              to={item.href}
            >
              <Icon
                className={clsx(
                  "flex-shrink-0 transition-transform duration-200 group-hover:scale-110",
                  isActive ? "text-success" : "",
                )}
                size={20}
              />
              {!isCollapsed && <span className="text-sm">{item.label}</span>}
            </Link>
          );

          if (isCollapsed) {
            return (
              <Tooltip
                key={item.href}
                content={item.label}
                placement="right"
              >
                {linkContent}
              </Tooltip>
            );
          }

          return linkContent;
        })}
      </nav>

      {/* Collapse Toggle */}
      <div className="border-t border-divider p-2">
        <Button
          className="w-full"
          size="sm"
          variant="light"
          onPress={toggle}
        >
          {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          {!isCollapsed && (
            <span className="ml-1 text-xs">Collapse</span>
          )}
        </Button>
      </div>
    </aside>
  );
}

function MobileSidebar() {
  const { isMobileOpen, closeMobile } = useSidebarStore();
  const location = useLocation();

  if (!isMobileOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        role="button"
        tabIndex={0}
        onClick={closeMobile}
        onKeyDown={(e) => e.key === "Escape" && closeMobile()}
      />
      {/* Mobile sidebar panel */}
      <aside className="fixed left-0 top-0 h-screen w-[260px] bg-content1 border-r border-divider z-50 lg:hidden shadow-xl animate-slideIn">
        <div className="flex items-center justify-between h-16 border-b border-divider px-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-sm bg-success flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="font-semibold text-foreground text-lg">Admin</span>
          </div>
          <Button isIconOnly size="sm" variant="light" onPress={closeMobile}>
            <X size={18} />
          </Button>
        </div>
        <nav className="py-4 px-2 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                className={clsx(
                  "flex items-center gap-3 px-3 py-2.5 rounded-sm transition-all duration-200",
                  isActive
                    ? "bg-success/15 text-success font-medium"
                    : "text-default-500 hover:text-foreground hover:bg-default-100",
                )}
                to={item.href}
                onClick={closeMobile}
              >
                <Icon size={20} />
                <span className="text-sm">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}

function Header() {
  const { isCollapsed, toggleMobile } = useSidebarStore();

  return (
    <header
      className={clsx(
        "h-16 border-b border-divider bg-content1/80 backdrop-blur-md fixed top-0 right-0 z-30 flex items-center justify-between px-4 lg:px-6 transition-all duration-300",
        isCollapsed ? "lg:left-[68px]" : "lg:left-[240px]",
        "left-0",
      )}
    >
      <div className="flex items-center gap-3">
        <Button
          isIconOnly
          className="lg:hidden"
          size="sm"
          variant="light"
          onPress={toggleMobile}
        >
          <Menu size={20} />
        </Button>
        <Input
          className="w-[200px] sm:w-[300px]"
          classNames={{
            inputWrapper: "bg-default-100 rounded-sm h-9",
            input: "text-sm",
          }}
          placeholder="Search..."
          size="sm"
          startContent={<Search className="text-default-400" size={16} />}
          type="search"
        />
      </div>
      <div className="flex items-center gap-2">
        <ThemeSwitch />
        <Badge color="danger" content="3" shape="circle" size="sm">
          <Button isIconOnly size="sm" variant="light">
            <Bell className="text-default-500" size={20} />
          </Button>
        </Badge>
        <Avatar
          className="ml-2"
          name="Admin"
          size="sm"
          src="https://i.pravatar.cc/150?u=admin"
        />
      </div>
    </header>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isCollapsed } = useSidebarStore();

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <MobileSidebar />
      <Header />
      <main
        className={clsx(
          "pt-16 min-h-screen transition-all duration-300 p-4 lg:p-6",
          isCollapsed ? "lg:ml-[68px]" : "lg:ml-[240px]",
        )}
      >
        {children}
      </main>
    </div>
  );
}
