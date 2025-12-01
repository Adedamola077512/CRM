import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function DashboardLayout() {
  return (
    <div className="min-h-screen flex bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Topbar />

        {/* Page content loads here */}
        <div className="p-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
