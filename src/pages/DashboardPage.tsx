import { Card, CardBody, CardHeader } from "@heroui/card";
import { Chip } from "@heroui/chip";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
} from "@heroui/table";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import { Activity, Clock } from "lucide-react";

import StatCard from "@/components/StatCard";
import PageHeader from "@/components/PageHeader";
import { stats, revenueData, orders, recentActivity } from "@/data/mockData";

const statusColorMap: Record<string, "success" | "warning" | "primary" | "danger"> = {
  Delivered: "success",
  Shipped: "primary",
  Pending: "warning",
  Cancelled: "danger",
};

export default function DashboardPage() {
  const recentOrders = orders.slice(0, 5);

  return (
    <div className="space-y-6">
      <PageHeader
        description="Overview of your business metrics"
        title="Dashboard"
      />

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue Chart */}
        <Card className="lg:col-span-2 border border-divider rounded-sm">
          <CardHeader className="pb-0 px-4 pt-4">
            <h3 className="text-sm font-semibold text-foreground">Revenue Overview</h3>
          </CardHeader>
          <CardBody className="px-2 pb-4">
            <ResponsiveContainer height={280} width="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  stroke="var(--heroui-divider)"
                  strokeDasharray="3 3"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  fontSize={12}
                  stroke="var(--heroui-default-400)"
                  tickLine={false}
                />
                <YAxis
                  fontSize={12}
                  stroke="var(--heroui-default-400)"
                  tickFormatter={(v) => `$${v / 1000}k`}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--heroui-content1)",
                    border: "1px solid var(--heroui-divider)",
                    borderRadius: "2px",
                    fontSize: "12px",
                  }}
                  formatter={(value: number) => [`$${value.toLocaleString()}`, "Revenue"]}
                />
                <Area
                  dataKey="revenue"
                  fill="url(#colorRevenue)"
                  stroke="#10b981"
                  strokeWidth={2}
                  type="monotone"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>

        {/* Orders Chart */}
        <Card className="border border-divider rounded-sm">
          <CardHeader className="pb-0 px-4 pt-4">
            <h3 className="text-sm font-semibold text-foreground">Orders Trend</h3>
          </CardHeader>
          <CardBody className="px-2 pb-4">
            <ResponsiveContainer height={280} width="100%">
              <LineChart data={revenueData}>
                <CartesianGrid
                  stroke="var(--heroui-divider)"
                  strokeDasharray="3 3"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  fontSize={12}
                  stroke="var(--heroui-default-400)"
                  tickLine={false}
                />
                <YAxis
                  fontSize={12}
                  stroke="var(--heroui-default-400)"
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--heroui-content1)",
                    border: "1px solid var(--heroui-divider)",
                    borderRadius: "2px",
                    fontSize: "12px",
                  }}
                />
                <Line
                  dataKey="orders"
                  dot={false}
                  stroke="#f59e0b"
                  strokeWidth={2}
                  type="monotone"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recent Orders */}
        <Card className="lg:col-span-2 border border-divider rounded-sm">
          <CardHeader className="px-4 pt-4 pb-2">
            <h3 className="text-sm font-semibold text-foreground">Recent Orders</h3>
          </CardHeader>
          <CardBody className="px-0 pb-0">
            <Table
              aria-label="Recent orders"
              classNames={{
                wrapper: "rounded-none shadow-none",
              }}
              removeWrapper={false}
            >
              <TableHeader>
                <TableColumn>ORDER</TableColumn>
                <TableColumn>CUSTOMER</TableColumn>
                <TableColumn>AMOUNT</TableColumn>
                <TableColumn>STATUS</TableColumn>
              </TableHeader>
              <TableBody>
                {recentOrders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-mono text-xs">{order.id}</TableCell>
                    <TableCell className="text-sm">{order.customer}</TableCell>
                    <TableCell className="font-medium text-sm">
                      ${order.amount.toFixed(2)}
                    </TableCell>
                    <TableCell>
                      <Chip
                        className="rounded-sm text-xs"
                        color={statusColorMap[order.status]}
                        size="sm"
                        variant="flat"
                      >
                        {order.status}
                      </Chip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardBody>
        </Card>

        {/* Activity Feed */}
        <Card className="border border-divider rounded-sm">
          <CardHeader className="px-4 pt-4 pb-2 flex items-center gap-2">
            <Activity className="text-success" size={16} />
            <h3 className="text-sm font-semibold text-foreground">Recent Activity</h3>
          </CardHeader>
          <CardBody className="px-4 pb-4">
            <div className="space-y-4">
              {recentActivity.map((item) => (
                <div key={item.id} className="flex items-start gap-3">
                  <div className="w-2 h-2 mt-1.5 rounded-full bg-success flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground font-medium">{item.action}</p>
                    <p className="text-xs text-default-400 truncate">{item.detail}</p>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <Clock className="text-default-400" size={10} />
                    <span className="text-xs text-default-400 whitespace-nowrap">
                      {item.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
