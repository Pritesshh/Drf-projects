import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function RootLayout() {
  return (
    <div className="flex min-h-screen bg-graphite-950">
      <Sidebar />
      <main className="ml-[240px] flex-1 overflow-y-auto p-6">
        <Outlet />
      </main>
    </div>
  );
}