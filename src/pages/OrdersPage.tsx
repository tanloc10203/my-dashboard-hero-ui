import { useState, useMemo } from "react";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
} from "@heroui/table";
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import { Chip } from "@heroui/chip";
import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from "@heroui/dropdown";
import { Pagination } from "@heroui/pagination";
import { Search, Filter, Download, MoreVertical } from "lucide-react";

import PageHeader from "@/components/PageHeader";
import { orders } from "@/data/mockData";

const statusColorMap: Record<string, "success" | "warning" | "primary" | "danger"> = {
  Delivered: "success",
  Shipped: "primary",
  Pending: "warning",
  Cancelled: "danger",
};

const ROWS_PER_PAGE = 8;

export default function OrdersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);

  const filteredOrders = useMemo(() => {
    let result = orders;

    if (search) {
      const q = search.toLowerCase();

      result = result.filter(
        (o) =>
          o.id.toLowerCase().includes(q) ||
          o.customer.toLowerCase().includes(q) ||
          o.product.toLowerCase().includes(q),
      );
    }
    if (statusFilter !== "all") {
      result = result.filter((o) => o.status === statusFilter);
    }

    return result;
  }, [search, statusFilter]);

  const totalPages = Math.ceil(filteredOrders.length / ROWS_PER_PAGE);
  const paginatedOrders = filteredOrders.slice(
    (page - 1) * ROWS_PER_PAGE,
    page * ROWS_PER_PAGE,
  );

  return (
    <div className="space-y-4">
      <PageHeader
        actions={
          <Button
            className="rounded-sm font-medium"
            size="sm"
            startContent={<Download size={16} />}
            variant="flat"
          >
            Export
          </Button>
        }
        description={`${orders.length} total orders`}
        title="Orders"
      />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Input
          className="w-full sm:max-w-[300px]"
          classNames={{
            inputWrapper: "bg-default-100 rounded-sm h-9",
            input: "text-sm",
          }}
          placeholder="Search orders..."
          size="sm"
          startContent={<Search className="text-default-400" size={16} />}
          value={search}
          onValueChange={(v) => {
            setSearch(v);
            setPage(1);
          }}
        />
        <Dropdown>
          <DropdownTrigger>
            <Button
              className="rounded-sm"
              size="sm"
              startContent={<Filter size={14} />}
              variant="flat"
            >
              {statusFilter === "all" ? "All Status" : statusFilter}
            </Button>
          </DropdownTrigger>
          <DropdownMenu
            aria-label="Filter by status"
            selectedKeys={new Set([statusFilter])}
            selectionMode="single"
            onSelectionChange={(keys) => {
              setStatusFilter(Array.from(keys)[0] as string);
              setPage(1);
            }}
          >
            <DropdownItem key="all">All Status</DropdownItem>
            <DropdownItem key="Pending">Pending</DropdownItem>
            <DropdownItem key="Shipped">Shipped</DropdownItem>
            <DropdownItem key="Delivered">Delivered</DropdownItem>
            <DropdownItem key="Cancelled">Cancelled</DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </div>

      {/* Table */}
      <Table
        aria-label="Orders table"
        bottomContent={
          totalPages > 1 ? (
            <div className="flex justify-center py-2">
              <Pagination
                showControls
                color="success"
                page={page}
                size="sm"
                total={totalPages}
                onChange={setPage}
              />
            </div>
          ) : null
        }
        classNames={{
          wrapper: "rounded-sm border border-divider shadow-sm",
        }}
      >
        <TableHeader>
          <TableColumn>ORDER ID</TableColumn>
          <TableColumn>CUSTOMER</TableColumn>
          <TableColumn>PRODUCT</TableColumn>
          <TableColumn>AMOUNT</TableColumn>
          <TableColumn>STATUS</TableColumn>
          <TableColumn>DATE</TableColumn>
          <TableColumn align="center">ACTIONS</TableColumn>
        </TableHeader>
        <TableBody emptyContent="No orders found">
          {paginatedOrders.map((order) => (
            <TableRow key={order.id}>
              <TableCell>
                <span className="font-mono text-xs font-medium">{order.id}</span>
              </TableCell>
              <TableCell>
                <div>
                  <p className="text-sm font-medium">{order.customer}</p>
                  <p className="text-xs text-default-400">{order.email}</p>
                </div>
              </TableCell>
              <TableCell>
                <span className="text-sm">{order.product}</span>
              </TableCell>
              <TableCell>
                <span className="font-medium">${order.amount.toFixed(2)}</span>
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
              <TableCell>
                <span className="text-sm text-default-500">{order.date}</span>
              </TableCell>
              <TableCell>
                <div className="flex justify-center">
                  <Dropdown>
                    <DropdownTrigger>
                      <Button isIconOnly size="sm" variant="light">
                        <MoreVertical size={16} />
                      </Button>
                    </DropdownTrigger>
                    <DropdownMenu aria-label="Order actions">
                      <DropdownItem key="view">View Details</DropdownItem>
                      <DropdownItem key="track">Track Order</DropdownItem>
                      <DropdownItem key="cancel" className="text-danger" color="danger">
                        Cancel Order
                      </DropdownItem>
                    </DropdownMenu>
                  </Dropdown>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
