import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { Outlet } from "react-router-dom";
import "../styles/layout.css";

export default function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [themeMode, setThemeMode] = useState(() => {
    const saved = localStorage.getItem("themeMode");
    return saved === "dark" ? "dark" : "light";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", themeMode);
    localStorage.setItem("themeMode", themeMode);
  }, [themeMode]);

  return (
    <div className={`layout ${isSidebarOpen ? "sidebar-open" : "sidebar-collapsed"}`}>
      <Sidebar />
      <div className="main">
        <Topbar
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
          themeMode={themeMode}
          onThemeChange={setThemeMode}
        />
        <Outlet />
      </div>
    </div>
  );
}
