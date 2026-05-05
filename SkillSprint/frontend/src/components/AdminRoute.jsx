import { Navigate, Outlet } from "react-router-dom";

export default function AdminRoute() {
  try {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    return user?.role === "admin" ? <Outlet /> : <Navigate to="/dashboard" replace />;
  } catch {
    return <Navigate to="/dashboard" replace />;
  }
}
