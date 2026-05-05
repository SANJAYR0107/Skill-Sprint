import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute() {
  const user = localStorage.getItem("user");
  const token = localStorage.getItem("token");
  return user && token ? <Outlet /> : <Navigate to="/login" />;
}
