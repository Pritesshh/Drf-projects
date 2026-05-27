import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { adminAPI } from "../../services/api";
import PageTransition from "../../components/ui/PageTransition";

function cn(...classes) { return classes.filter(Boolean).join(" "); }

function TableSkeleton({ rows = 6 }) {
  return (
    <div className="animate-pulse">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 border-b border-graphite-500 px-5 py-4">
          <div className="h-3 w-32 rounded-sm bg-graphite-500" />
          <div className="h-3 w-40 rounded-sm bg-graphite-500" />
          <div className="h-3 w-20 rounded-sm bg-graphite-500" />
          <div className="ml-auto h-3 w-16 rounded-sm bg-graphite-500" />
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Confirm Dialog                                                     */
/* ------------------------------------------------------------------ */

function ConfirmDialog({ title, message, onConfirm, onCancel }) {
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-graphite-900/80"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.2 }}
        className="w-[380px] border border-graphite-400 bg-graphite-800 p-6"
      >
        <p className="font-display text-sm font-medium text-beige-100">{title}</p>
        <p className="mt-2 font-display text-xs text-warmgray-400">{message}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button onClick={onCancel}
            className="border border-graphite-400 px-4 py-2 font-display text-[10px] uppercase tracking-widest text-warmgray-400 transition-colors hover:border-warmgray-400">
            Cancel
          </button>
          <button onClick={onConfirm}
            className="bg-danger-500 px-4 py-2 font-display text-[10px] font-semibold uppercase tracking-widest text-beige-200 transition-colors hover:bg-danger-400">
            Confirm
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Users Page                                                    */
/* ------------------------------------------------------------------ */

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [confirmUser, setConfirmUser] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page_size: 100 };
      if (search) params.search = search;
      if (roleFilter) params.role = roleFilter;
      const res = await adminAPI.users(params);
      setUsers(res.data.results);
    } finally { setLoading(false); }
  }, [search, roleFilter]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleSuspend = async (user) => {
    try {
      await adminAPI.suspendUser(user.id);
      setConfirmUser(null);
      fetchData();
    } catch {}
  };

  const handleDelete = async (user) => {
    try {
      await adminAPI.deleteUser(user.id);
      setConfirmUser(null);
      fetchData();
    } catch {}
  };

  const handleConfirm = () => {
    if (!confirmUser) return;
    if (confirmUser.action === "suspend") handleSuspend(confirmUser.user);
    else handleDelete(confirmUser.user);
  };

  return (
    <PageTransition>
      <div className="mb-6 flex items-end justify-between">
        <div>
          <p className="font-display text-[10px] uppercase tracking-[0.22em] text-warmgray-400">
            Control Room
          </p>
          <h1 className="mt-1 font-display text-[clamp(1.6rem,3vw,2.8rem)] font-light leading-[0.88] tracking-tighter text-beige-100">
            User
            <br />
            <span className="text-emerald-400">Management.</span>
          </h1>
        </div>
        <p className="font-mono text-[10px] text-warmgray-500">{users.length} users</p>
      </div>

      {/* Search */}
      <div className="mb-px flex items-center border border-graphite-400">
        <div className="relative flex-1">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-warmgray-500">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, phone..."
            className="w-full border-0 bg-graphite-700 py-3 pl-9 pr-4 font-display text-sm text-beige-200 placeholder-warmgray-500 outline-none focus:bg-graphite-600"
          />
        </div>
        {search && (
          <button onClick={() => setSearch("")} className="px-3 text-warmgray-500 transition-colors hover:text-beige-200">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="mb-4 flex gap-px border border-graphite-400 bg-graphite-600 px-1 py-1">
        {[
          { key: null, label: "All" },
          { key: "admin", label: "Admins" },
          { key: "store_owner", label: "Store Owners" },
          { key: "inactive", label: "Inactive" },
        ].map((opt) => (
          <button key={opt.key ?? "all"}
            onClick={() => setRoleFilter(roleFilter === opt.key ? null : opt.key)}
            className={cn("px-3 py-1.5 font-display text-[10px] uppercase tracking-widest transition-colors",
              roleFilter === opt.key ? "bg-emerald-400/10 text-emerald-300" : "text-warmgray-400 hover:text-warmgray-200"
            )}>
            {opt.label}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="border border-graphite-400 bg-graphite-800">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-graphite-400 bg-graphite-600/50">
                {["User", "Email / Phone", "Role", "Status", "Joined", "Actions"].map((h) => (
                  <th key={h} className="px-5 py-3 text-left font-display text-[10px] font-medium uppercase tracking-widest text-warmgray-400">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6} className="p-0"><TableSkeleton /></td></tr>
              ) : users.length === 0 ? (
                <tr><td colSpan={6} className="px-5 py-12 text-center font-display text-xs text-warmgray-500">No users found</td></tr>
              ) : (
                users.map((u, i) => (
                  <motion.tr key={u.id}
                    initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: i * 0.02 }}
                    className="border-b border-graphite-500 transition-colors hover:bg-graphite-600/60"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="grid h-8 w-8 place-items-center border border-graphite-400 bg-graphite-700">
                          <span className="font-display text-xs font-medium text-beige-200">{(u.store_name || u.username).charAt(0)}</span>
                        </div>
                        <div>
                          <p className="font-display text-sm font-medium text-beige-200">{u.store_name || u.username}</p>
                          {u.username !== u.store_name && <p className="font-mono text-[9px] text-warmgray-500">@{u.username}</p>}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-display text-xs text-warmgray-300">{u.email || "—"}</p>
                      <p className="font-mono text-[10px] text-warmgray-500">{u.phone || "—"}</p>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={cn(
                        "inline-block px-2 py-0.5 font-mono text-[9px]",
                        u.is_superuser ? "bg-emerald-700/15 text-emerald-300" :
                        u.is_staff ? "bg-graphite-500 text-beige-300" :
                        "bg-warmgray-600/20 text-warmgray-300"
                      )}>
                        {u.is_superuser ? "Superadmin" : u.is_staff ? "Admin" : u.is_store_owner ? "Store Owner" : "User"}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={cn(
                        "inline-flex items-center gap-1.5 font-mono text-[10px]",
                        u.is_active ? "text-emerald-300" : "text-danger-400"
                      )}>
                        <span className={cn("inline-block h-1.5 w-1.5 rounded-full", u.is_active ? "bg-emerald-400" : "bg-danger-400")} />
                        {u.is_active ? "Active" : "Suspended"}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-[10px] text-warmgray-500">
                      {new Date(u.date_joined).toLocaleDateString("en-IN")}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <button onClick={() => setConfirmUser({ user: u, action: "suspend" })}
                          className={cn(
                            "px-2.5 py-1 font-display text-[8px] uppercase tracking-widest transition-colors",
                            u.is_active
                              ? "border border-warning-500/50 text-warning-300 hover:bg-warning-600/20"
                              : "border border-emerald-500/50 text-emerald-300 hover:bg-emerald-700/20"
                          )}>
                          {u.is_active ? "Suspend" : "Activate"}
                        </button>
                        <button onClick={() => setConfirmUser({ user: u, action: "delete" })}
                          className="border border-danger-500/40 px-2.5 py-1 font-display text-[8px] uppercase tracking-widest text-danger-400 transition-colors hover:bg-danger-600/20">
                          Delete
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {confirmUser && (
          <ConfirmDialog
            title={confirmUser.action === "suspend" ? `${confirmUser.user.is_active ? "Suspend" : "Activate"} User` : "Delete User"}
            message={confirmUser.action === "suspend"
              ? `Are you sure you want to ${confirmUser.user.is_active ? "suspend" : "activate"} ${confirmUser.user.store_name || confirmUser.user.username}?`
              : `This will permanently deactivate ${confirmUser.user.store_name || confirmUser.user.username}. Their data will be preserved.`
            }
            onConfirm={handleConfirm}
            onCancel={() => setConfirmUser(null)}
          />
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
