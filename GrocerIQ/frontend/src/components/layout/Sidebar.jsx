import { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import gsap from "gsap";
import { useAuth } from "../../store/authStore";

const navItems = [
  { label: "Dashboard", path: "/" },
  { label: "POS Terminal", path: "/pos" },
  { label: "Inventory", path: "/inventory" },
  { label: "Customers", path: "/customers" },
];

const adminItems = [
  { label: "Dashboard", path: "/admin" },
  { label: "Users", path: "/admin/users" },
  { label: "Shops", path: "/admin/shops" },
  { label: "Orders", path: "/admin/orders" },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const isAdmin = user?.role === "ADMIN";
  const sidebarRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".sidebar-item", {
        opacity: 0,
        x: -12,
        duration: 0.4,
        stagger: 0.04,
        ease: "power3.out",
        delay: 0.1,
      });
    }, sidebarRef);
    return () => ctx.revert();
  }, []);

  const linkClass = ({ isActive }) =>
    `sidebar-item flex items-center gap-3 px-3 py-2.5 font-display text-xs font-medium uppercase tracking-wider transition-all duration-200 ${
      isActive
        ? "bg-emerald-400/10 text-emerald-300 border-l-2 border-emerald-400"
        : "text-warmgray-300 hover:text-beige-200 hover:bg-graphite-600/50 border-l-2 border-transparent"
    }`;

  return (
    <aside
      ref={sidebarRef}
      className="fixed left-0 top-0 z-40 flex h-screen w-[240px] flex-col border-r border-graphite-600 bg-graphite-900"
    >
      {/* Brand */}
      <div className="flex items-center gap-3 border-b border-graphite-600 px-5 py-5">
        <div className="flex h-8 w-8 items-center justify-center bg-emerald-400 text-[11px] font-bold tracking-tight text-graphite-950">
          GQ
        </div>
        <div>
          <p className="font-display text-sm font-semibold tracking-tight text-beige-100">
            GrocerIQ
          </p>
          <p className="font-display text-[9px] uppercase tracking-widest text-warmgray-500">
            Retail OS
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-6">
        <p className="sidebar-item mb-2 px-3 font-display text-[8px] uppercase tracking-[0.25em] text-warmgray-600">
          Main
        </p>
        {navItems.map((item) => (
          <NavLink key={item.path} to={item.path} className={linkClass} end={item.path === "/"}>
            {item.label}
          </NavLink>
        ))}

        {isAdmin && (
          <>
            <div className="sidebar-item my-4 border-t border-graphite-600" />
            <p className="sidebar-item mb-2 px-3 font-display text-[8px] uppercase tracking-[0.25em] text-warmgray-600">
              Admin
            </p>
            {adminItems.map((item) => (
              <NavLink key={item.path} to={item.path} className={linkClass}>
                {item.label}
              </NavLink>
            ))}
          </>
        )}
      </nav>

      {/* User footer */}
      <div className="border-t border-graphite-600 px-5 py-4">
        <p className="font-display text-sm font-medium tracking-tight text-beige-200">
          {user?.username}
        </p>
        <p className="font-display text-[9px] uppercase tracking-widest text-warmgray-500">
          {user?.role === "ADMIN" ? "Administrator" : "Store Owner"}
        </p>
        <button
          onClick={logout}
          className="mt-3 font-display text-[9px] uppercase tracking-widest text-warmgray-500 transition-colors hover:text-danger-400"
        >
          Sign out
        </button>
      </div>
    </aside>
  );
}
