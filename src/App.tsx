import { Route, Routes } from "react-router-dom";

import AdminLayout from "@/layouts/AdminLayout";
import DashboardPage from "@/pages/DashboardPage";
import UsersPage from "@/pages/UsersPage";
import ProductsPage from "@/pages/ProductsPage";
import OrdersPage from "@/pages/OrdersPage";
import SettingsPage from "@/pages/SettingsPage";

function App() {
  return (
    <AdminLayout>
      <Routes>
        <Route element={<DashboardPage />} path="/" />
        <Route element={<UsersPage />} path="/users" />
        <Route element={<ProductsPage />} path="/products" />
        <Route element={<OrdersPage />} path="/orders" />
        <Route element={<SettingsPage />} path="/settings" />
      </Routes>
    </AdminLayout>
  );
}

export default App;
