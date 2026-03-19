export interface User {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Editor" | "Viewer";
  status: "Active" | "Inactive";
  avatar: string;
  joinDate: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
  status: "In Stock" | "Low Stock" | "Out of Stock";
}

export interface Order {
  id: string;
  customer: string;
  email: string;
  product: string;
  amount: number;
  status: "Pending" | "Shipped" | "Delivered" | "Cancelled";
  date: string;
}

export interface StatCard {
  label: string;
  value: string;
  change: number;
  icon: string;
}

export const stats: StatCard[] = [
  { label: "Total Revenue", value: "$45,231", change: 12.5, icon: "dollar" },
  { label: "Active Users", value: "2,350", change: 8.2, icon: "users" },
  { label: "Total Orders", value: "1,247", change: -3.1, icon: "orders" },
  { label: "Growth Rate", value: "23.5%", change: 4.7, icon: "growth" },
];

export const revenueData = [
  { month: "Jan", revenue: 4000, orders: 240 },
  { month: "Feb", revenue: 3800, orders: 221 },
  { month: "Mar", revenue: 5200, orders: 310 },
  { month: "Apr", revenue: 4800, orders: 290 },
  { month: "May", revenue: 6100, orders: 350 },
  { month: "Jun", revenue: 5600, orders: 320 },
  { month: "Jul", revenue: 7200, orders: 410 },
  { month: "Aug", revenue: 6800, orders: 390 },
  { month: "Sep", revenue: 7500, orders: 430 },
  { month: "Oct", revenue: 8200, orders: 470 },
  { month: "Nov", revenue: 7800, orders: 450 },
  { month: "Dec", revenue: 9100, orders: 520 },
];

const avatarBase = "https://i.pravatar.cc/150?u=";

export const users: User[] = [
  { id: "1", name: "Tony Reichert", email: "tony@example.com", role: "Admin", status: "Active", avatar: `${avatarBase}tony`, joinDate: "2024-01-15" },
  { id: "2", name: "Zoey Lang", email: "zoey@example.com", role: "Editor", status: "Active", avatar: `${avatarBase}zoey`, joinDate: "2024-02-20" },
  { id: "3", name: "Jane Fisher", email: "jane@example.com", role: "Viewer", status: "Active", avatar: `${avatarBase}jane`, joinDate: "2024-03-10" },
  { id: "4", name: "William Howard", email: "william@example.com", role: "Admin", status: "Inactive", avatar: `${avatarBase}william`, joinDate: "2024-01-05" },
  { id: "5", name: "Emily Collins", email: "emily@example.com", role: "Editor", status: "Active", avatar: `${avatarBase}emily`, joinDate: "2024-04-18" },
  { id: "6", name: "Brian Kim", email: "brian@example.com", role: "Viewer", status: "Active", avatar: `${avatarBase}brian`, joinDate: "2024-05-22" },
  { id: "7", name: "Laura Thompson", email: "laura@example.com", role: "Editor", status: "Inactive", avatar: `${avatarBase}laura`, joinDate: "2024-03-30" },
  { id: "8", name: "Michael Chen", email: "michael@example.com", role: "Admin", status: "Active", avatar: `${avatarBase}michael`, joinDate: "2024-06-01" },
  { id: "9", name: "Sophie Turner", email: "sophie@example.com", role: "Viewer", status: "Active", avatar: `${avatarBase}sophie`, joinDate: "2024-07-14" },
  { id: "10", name: "David Park", email: "david@example.com", role: "Editor", status: "Active", avatar: `${avatarBase}david`, joinDate: "2024-08-08" },
  { id: "11", name: "Olivia Martinez", email: "olivia@example.com", role: "Viewer", status: "Inactive", avatar: `${avatarBase}olivia`, joinDate: "2024-02-28" },
  { id: "12", name: "James Wilson", email: "james@example.com", role: "Admin", status: "Active", avatar: `${avatarBase}james`, joinDate: "2024-09-12" },
  { id: "13", name: "Ava Robinson", email: "ava@example.com", role: "Editor", status: "Active", avatar: `${avatarBase}ava`, joinDate: "2024-10-05" },
  { id: "14", name: "Lucas Garcia", email: "lucas@example.com", role: "Viewer", status: "Active", avatar: `${avatarBase}lucas`, joinDate: "2024-11-20" },
  { id: "15", name: "Mia Johnson", email: "mia@example.com", role: "Editor", status: "Inactive", avatar: `${avatarBase}mia`, joinDate: "2024-04-30" },
  { id: "16", name: "Noah Brown", email: "noah@example.com", role: "Viewer", status: "Active", avatar: `${avatarBase}noah`, joinDate: "2024-12-01" },
  { id: "17", name: "Emma Davis", email: "emma@example.com", role: "Admin", status: "Active", avatar: `${avatarBase}emma`, joinDate: "2024-06-15" },
  { id: "18", name: "Liam Taylor", email: "liam@example.com", role: "Editor", status: "Active", avatar: `${avatarBase}liam`, joinDate: "2024-07-28" },
  { id: "19", name: "Isabella Moore", email: "isabella@example.com", role: "Viewer", status: "Inactive", avatar: `${avatarBase}isabella`, joinDate: "2024-08-19" },
  { id: "20", name: "Ethan Anderson", email: "ethan@example.com", role: "Admin", status: "Active", avatar: `${avatarBase}ethan`, joinDate: "2024-09-30" },
];

export const products: Product[] = [
  { id: "P001", name: "Wireless Headphones Pro", category: "Electronics", price: 299.99, stock: 145, image: "🎧", status: "In Stock" },
  { id: "P002", name: "Mechanical Keyboard RGB", category: "Electronics", price: 189.99, stock: 8, image: "⌨️", status: "Low Stock" },
  { id: "P003", name: "Ultra-Wide Monitor 34\"", category: "Electronics", price: 599.99, stock: 32, image: "🖥️", status: "In Stock" },
  { id: "P004", name: "Ergonomic Office Chair", category: "Furniture", price: 449.99, stock: 0, image: "🪑", status: "Out of Stock" },
  { id: "P005", name: "Standing Desk Electric", category: "Furniture", price: 699.99, stock: 23, image: "🪵", status: "In Stock" },
  { id: "P006", name: "Noise Cancelling Earbuds", category: "Electronics", price: 149.99, stock: 67, image: "🎵", status: "In Stock" },
  { id: "P007", name: "Webcam 4K HDR", category: "Electronics", price: 129.99, stock: 5, image: "📷", status: "Low Stock" },
  { id: "P008", name: "USB-C Hub 12-in-1", category: "Accessories", price: 79.99, stock: 210, image: "🔌", status: "In Stock" },
  { id: "P009", name: "Desk Lamp Smart LED", category: "Accessories", price: 89.99, stock: 54, image: "💡", status: "In Stock" },
  { id: "P010", name: "Mousepad XXL Gaming", category: "Accessories", price: 34.99, stock: 0, image: "🖱️", status: "Out of Stock" },
  { id: "P011", name: "External SSD 2TB", category: "Electronics", price: 189.99, stock: 41, image: "💾", status: "In Stock" },
  { id: "P012", name: "Cable Management Kit", category: "Accessories", price: 24.99, stock: 180, image: "🔧", status: "In Stock" },
];

export const orders: Order[] = [
  { id: "ORD-001", customer: "Tony Reichert", email: "tony@example.com", product: "Wireless Headphones Pro", amount: 299.99, status: "Delivered", date: "2025-03-15" },
  { id: "ORD-002", customer: "Zoey Lang", email: "zoey@example.com", product: "Mechanical Keyboard RGB", amount: 189.99, status: "Shipped", date: "2025-03-14" },
  { id: "ORD-003", customer: "Jane Fisher", email: "jane@example.com", product: "Ultra-Wide Monitor 34\"", amount: 599.99, status: "Pending", date: "2025-03-18" },
  { id: "ORD-004", customer: "William Howard", email: "william@example.com", product: "Ergonomic Office Chair", amount: 449.99, status: "Cancelled", date: "2025-03-10" },
  { id: "ORD-005", customer: "Emily Collins", email: "emily@example.com", product: "Standing Desk Electric", amount: 699.99, status: "Delivered", date: "2025-03-12" },
  { id: "ORD-006", customer: "Brian Kim", email: "brian@example.com", product: "Noise Cancelling Earbuds", amount: 149.99, status: "Shipped", date: "2025-03-16" },
  { id: "ORD-007", customer: "Laura Thompson", email: "laura@example.com", product: "Webcam 4K HDR", amount: 129.99, status: "Pending", date: "2025-03-18" },
  { id: "ORD-008", customer: "Michael Chen", email: "michael@example.com", product: "USB-C Hub 12-in-1", amount: 79.99, status: "Delivered", date: "2025-03-11" },
  { id: "ORD-009", customer: "Sophie Turner", email: "sophie@example.com", product: "Desk Lamp Smart LED", amount: 89.99, status: "Shipped", date: "2025-03-17" },
  { id: "ORD-010", customer: "David Park", email: "david@example.com", product: "External SSD 2TB", amount: 189.99, status: "Pending", date: "2025-03-19" },
  { id: "ORD-011", customer: "Olivia Martinez", email: "olivia@example.com", product: "Cable Management Kit", amount: 24.99, status: "Delivered", date: "2025-03-08" },
  { id: "ORD-012", customer: "James Wilson", email: "james@example.com", product: "Wireless Headphones Pro", amount: 299.99, status: "Cancelled", date: "2025-03-09" },
  { id: "ORD-013", customer: "Ava Robinson", email: "ava@example.com", product: "Mousepad XXL Gaming", amount: 34.99, status: "Shipped", date: "2025-03-15" },
  { id: "ORD-014", customer: "Lucas Garcia", email: "lucas@example.com", product: "Mechanical Keyboard RGB", amount: 189.99, status: "Delivered", date: "2025-03-07" },
  { id: "ORD-015", customer: "Mia Johnson", email: "mia@example.com", product: "Ergonomic Office Chair", amount: 449.99, status: "Pending", date: "2025-03-19" },
];

export const recentActivity = [
  { id: 1, action: "New order placed", detail: "ORD-015 by Mia Johnson", time: "2 min ago" },
  { id: 2, action: "User registered", detail: "Ethan Anderson joined", time: "15 min ago" },
  { id: 3, action: "Product updated", detail: "Wireless Headphones Pro stock +50", time: "1 hour ago" },
  { id: 4, action: "Order delivered", detail: "ORD-011 to Olivia Martinez", time: "2 hours ago" },
  { id: 5, action: "Payment received", detail: "$699.99 from Emily Collins", time: "3 hours ago" },
  { id: 6, action: "Product out of stock", detail: "Mousepad XXL Gaming", time: "5 hours ago" },
  { id: 7, action: "New review", detail: "5★ on Mechanical Keyboard by Lucas", time: "6 hours ago" },
  { id: 8, action: "Refund processed", detail: "$449.99 to William Howard", time: "8 hours ago" },
];
