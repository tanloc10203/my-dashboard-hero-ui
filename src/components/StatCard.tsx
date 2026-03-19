import { Card, CardBody } from "@heroui/card";
import { TrendingUp, TrendingDown, DollarSign, Users, ShoppingCart, BarChart3 } from "lucide-react";
import clsx from "clsx";

const iconMap: Record<string, React.ElementType> = {
  dollar: DollarSign,
  users: Users,
  orders: ShoppingCart,
  growth: BarChart3,
};

interface StatCardProps {
  label: string;
  value: string;
  change: number;
  icon: string;
}

export default function StatCard({ label, value, change, icon }: StatCardProps) {
  const Icon = iconMap[icon] || BarChart3;
  const isPositive = change >= 0;

  return (
    <Card className="border border-divider rounded-sm shadow-sm hover:shadow-md transition-shadow duration-200">
      <CardBody className="p-4">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-xs text-default-500 uppercase tracking-wider font-medium">
              {label}
            </p>
            <p className="text-2xl font-bold text-foreground tracking-tight">
              {value}
            </p>
            <div className="flex items-center gap-1">
              {isPositive ? (
                <TrendingUp className="text-success" size={14} />
              ) : (
                <TrendingDown className="text-danger" size={14} />
              )}
              <span
                className={clsx(
                  "text-xs font-medium",
                  isPositive ? "text-success" : "text-danger",
                )}
              >
                {isPositive ? "+" : ""}
                {change}%
              </span>
              <span className="text-xs text-default-400">vs last month</span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-sm bg-success/10 flex items-center justify-center">
            <Icon className="text-success" size={20} />
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
