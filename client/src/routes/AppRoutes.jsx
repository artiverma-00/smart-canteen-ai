import React from "react";
import { Route, Routes } from "react-router-dom";
import AdminLayout from "../components/layout/AdminLayout";
import ProtectedRoute from "../components/layout/ProtectedRoute";
import Landing from "../pages/Landing";
import Dashboard from "../pages/admin/Dashboard";
import Orders from "../pages/admin/Orders";
import MenuManagement from "../pages/admin/MenuManagement";
import Inventory from "../pages/admin/Inventory";
import Analytics from "../pages/admin/Analytics";
import AIOptimization from "../pages/admin/AIOptimization";
import Users from "../pages/admin/Users";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import StudentMenu from "../pages/student/Menu";
import StudentCart from "../pages/student/Cart";
import OrderHistory from "../pages/student/OrderHistory";
import Unauthorized from "../pages/Unauthorized";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      <Route
        path="/admin"
        element={(
          <ProtectedRoute allowedRoles={["admin", "staff"]}>
            <AdminLayout />
          </ProtectedRoute>
        )}
      >
        <Route
          path="dashboard"
          element={(
            <ProtectedRoute allowedRoles={["admin"]}>
              <Dashboard />
            </ProtectedRoute>
          )}
        />
        <Route path="orders" element={<Orders />} />
        <Route
          path="menu"
          element={(
            <ProtectedRoute allowedRoles={["admin"]}>
              <MenuManagement />
            </ProtectedRoute>
          )}
        />
        <Route
          path="inventory"
          element={(
            <ProtectedRoute allowedRoles={["admin"]}>
              <Inventory />
            </ProtectedRoute>
          )}
        />
        <Route
          path="analytics"
          element={(
            <ProtectedRoute allowedRoles={["admin"]}>
              <Analytics />
            </ProtectedRoute>
          )}
        />
        <Route
          path="ai"
          element={(
            <ProtectedRoute allowedRoles={["admin"]}>
              <AIOptimization />
            </ProtectedRoute>
          )}
        />
        <Route
          path="users"
          element={(
            <ProtectedRoute allowedRoles={["admin"]}>
              <Users />
            </ProtectedRoute>
          )}
        />
      </Route>

      <Route
        path="/student/menu"
        element={(
          <ProtectedRoute allowedRoles={["student"]}>
            <StudentMenu />
          </ProtectedRoute>
        )}
      />
      <Route
        path="/student/cart"
        element={(
          <ProtectedRoute allowedRoles={["student"]}>
            <StudentCart />
          </ProtectedRoute>
        )}
      />
      <Route
        path="/student/orders"
        element={(
          <ProtectedRoute allowedRoles={["student"]}>
            <OrderHistory />
          </ProtectedRoute>
        )}
      />

      <Route path="*" element={<Unauthorized />} />
    </Routes>
  );
}

export default AppRoutes;
