import { useState, useMemo } from "react";
import { Card, CardBody } from "@heroui/card";
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import { Chip } from "@heroui/chip";
import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from "@heroui/dropdown";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
} from "@heroui/table";
import { Search, Plus, Filter, LayoutGrid, List } from "lucide-react";

import PageHeader from "@/components/PageHeader";
import { products } from "@/data/mockData";

const statusColorMap: Record<string, "success" | "warning" | "danger"> = {
  "In Stock": "success",
  "Low Stock": "warning",
  "Out of Stock": "danger",
};

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");

  const categories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category))),
    [],
  );

  const filteredProducts = useMemo(() => {
    let result = products;

    if (search) {
      const q = search.toLowerCase();

      result = result.filter((p) => p.name.toLowerCase().includes(q));
    }
    if (categoryFilter !== "all") {
      result = result.filter((p) => p.category === categoryFilter);
    }

    return result;
  }, [search, categoryFilter]);

  return (
    <div className="space-y-4">
      <PageHeader
        actions={
          <Button
            className="rounded-sm font-medium"
            color="success"
            size="sm"
            startContent={<Plus size={16} />}
          >
            Add Product
          </Button>
        }
        description={`${products.length} total products`}
        title="Products"
      />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 justify-between">
        <div className="flex gap-3 flex-wrap">
          <Input
            className="w-full sm:w-[260px]"
            classNames={{
              inputWrapper: "bg-default-100 rounded-sm h-9",
              input: "text-sm",
            }}
            placeholder="Search products..."
            size="sm"
            startContent={<Search className="text-default-400" size={16} />}
            value={search}
            onValueChange={setSearch}
          />
          <Dropdown>
            <DropdownTrigger>
              <Button
                className="rounded-sm"
                size="sm"
                startContent={<Filter size={14} />}
                variant="flat"
              >
                {categoryFilter === "all" ? "All Categories" : categoryFilter}
              </Button>
            </DropdownTrigger>
            <DropdownMenu
              aria-label="Filter by category"
              selectedKeys={new Set([categoryFilter])}
              selectionMode="single"
              onSelectionChange={(keys) =>
                setCategoryFilter(Array.from(keys)[0] as string)
              }
            >
              <DropdownItem key="all">All Categories</DropdownItem>
              {categories.map((cat) => (
                <DropdownItem key={cat}>{cat}</DropdownItem>
              ))}
            </DropdownMenu>
          </Dropdown>
        </div>
        <div className="flex gap-1">
          <Button
            isIconOnly
            className="rounded-sm"
            color={viewMode === "grid" ? "success" : "default"}
            size="sm"
            variant={viewMode === "grid" ? "flat" : "light"}
            onPress={() => setViewMode("grid")}
          >
            <LayoutGrid size={16} />
          </Button>
          <Button
            isIconOnly
            className="rounded-sm"
            color={viewMode === "table" ? "success" : "default"}
            size="sm"
            variant={viewMode === "table" ? "flat" : "light"}
            onPress={() => setViewMode("table")}
          >
            <List size={16} />
          </Button>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredProducts.map((product) => (
            <Card
              key={product.id}
              className="border border-divider rounded-sm hover:shadow-md transition-shadow duration-200 group"
            >
              <CardBody className="p-4">
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-200">
                  {product.image}
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-foreground line-clamp-1">
                    {product.name}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-foreground">
                      ${product.price.toFixed(2)}
                    </span>
                    <Chip
                      className="rounded-sm text-xs"
                      color={statusColorMap[product.status]}
                      size="sm"
                      variant="flat"
                    >
                      {product.status}
                    </Chip>
                  </div>
                  <div className="flex items-center justify-between text-xs text-default-400">
                    <span>{product.category}</span>
                    <span>Stock: {product.stock}</span>
                  </div>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      ) : (
        /* Table View */
        <Table
          aria-label="Products table"
          classNames={{
            wrapper: "rounded-sm border border-divider shadow-sm",
          }}
        >
          <TableHeader>
            <TableColumn>PRODUCT</TableColumn>
            <TableColumn>CATEGORY</TableColumn>
            <TableColumn>PRICE</TableColumn>
            <TableColumn>STOCK</TableColumn>
            <TableColumn>STATUS</TableColumn>
          </TableHeader>
          <TableBody emptyContent="No products found">
            {filteredProducts.map((product) => (
              <TableRow key={product.id}>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{product.image}</span>
                    <span className="text-sm font-medium">{product.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-sm text-default-500">
                  {product.category}
                </TableCell>
                <TableCell className="font-medium">
                  ${product.price.toFixed(2)}
                </TableCell>
                <TableCell className="text-sm">{product.stock}</TableCell>
                <TableCell>
                  <Chip
                    className="rounded-sm text-xs"
                    color={statusColorMap[product.status]}
                    size="sm"
                    variant="flat"
                  >
                    {product.status}
                  </Chip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
