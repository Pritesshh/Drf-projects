import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import gsap from "gsap";
import Button from "../../components/ui/Button";
import CustomCursor from "../../components/ui/CustomCursor";
import { useAuth } from "../../store/authStore";

export default function AdminLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const terminalRef = useRef(null);
  const promptRef = useRef(null);
  const inputRef = useRef(null);
  const cursorBlinkRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      terminalRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.5 }
    )
      .fromTo(
        promptRef.current?.children,
        { opacity: 0, x: -12 },
        { opacity: 1, x: 0, duration: 0.4, stagger: 0.12 },
        "-=0.2"
      )
      .fromTo(
        ".admin-input-group",
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 },
        "-=0.1"
      );

    gsap.to(cursorBlinkRef.current, {
      opacity: 0,
      repeat: -1,
      yoyo: true,
      duration: 0.6,
      ease: "steps(1)",
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form);
      navigate("/", { replace: true });
    } catch {
      setError("ACCESS DENIED");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen bg-graphite-900">
      <CustomCursor />

      {/* Scanline overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-30 opacity-[0.04]"
        style={{
          background:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(58, 107, 88, 0.08) 2px, rgba(58, 107, 88, 0.08) 4px)",
        }}
      />
      <div
        className="pointer-events-none fixed left-0 top-0 z-30 h-full w-full opacity-[0.015]"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.8) 100%)",
        }}
      />

      {/* Screen-line sweep */}
      <div className="screen-line fixed left-0 top-0 z-30 h-full w-full pointer-events-none" />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-4xl flex-col justify-center px-8">
        <div ref={terminalRef}>
          {/* Terminal header */}
          <div className="mb-12 flex items-center gap-4 border-b border-graphite-500 pb-4">
            <div className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-danger-500" />
              <span className="inline-block h-2 w-2 rounded-full bg-warning-500" />
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-warmgray-500">
              admin — GrocerIQ Kernel v0.1.0
            </span>
          </div>

          {/* Boot messages */}
          <div ref={promptRef} className="mb-10 space-y-2 font-mono text-xs text-warmgray-500">
            <p className="flex items-center gap-2">
              <span className="text-emerald-400">&gt;</span>
              <span>Initializing kernel...</span>
              <span className="text-emerald-400">[OK]</span>
            </p>
            <p className="flex items-center gap-2">
              <span className="text-emerald-400">&gt;</span>
              <span>Loading system modules...</span>
              <span className="text-emerald-400">[OK]</span>
            </p>
            <p className="flex items-center gap-2">
              <span className="text-emerald-400">&gt;</span>
              <span>Establishing secure channel...</span>
              <span className="text-emerald-400">[OK]</span>
            </p>
            <p className="flex items-center gap-2">
              <span className="text-emerald-400">&gt;</span>
              <span>System ready. Authentication required.</span>
            </p>
          </div>

          {/* Login form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="font-mono text-xs uppercase tracking-wider text-danger-400"
              >
                ! {error}
              </motion.p>
            )}

            <div className="admin-input-group">
              <label className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-warmgray-500">
                <span className="text-emerald-400">&gt;</span> Username
              </label>
              <div className="relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={form.username}
                  onChange={(e) =>
                    setForm({ ...form, username: e.target.value })
                  }
                  className="w-full border-0 border-b border-graphite-500 bg-transparent px-0 py-3 font-mono text-sm text-emerald-300 outline-none transition-colors placeholder:text-warmgray-500 focus:border-emerald-400"
                  placeholder="root"
                  autoComplete="username"
                />
              </div>
            </div>

            <div className="admin-input-group">
              <label className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-warmgray-500">
                <span className="text-emerald-400">&gt;</span> Password
              </label>
              <div className="relative flex items-center">
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  className="w-full border-0 border-b border-graphite-500 bg-transparent px-0 py-3 font-mono text-sm text-emerald-300 outline-none transition-colors placeholder:text-warmgray-500 focus:border-emerald-400"
                  placeholder="••••••••"
                  autoComplete="current-password"
                />
                <span
                  ref={cursorBlinkRef}
                  className="ml-1 inline-block h-4 w-2 bg-emerald-400"
                />
              </div>
            </div>

            <div className="admin-input-group pt-2">
              <Button
                type="submit"
                variant="outline"
                size="lg"
                loading={loading}
                className="w-full border-emerald-400/50 font-mono text-xs uppercase tracking-[0.25em]"
              >
                Authenticate
              </Button>
            </div>
          </form>

          <div className="mt-12 border-t border-graphite-500 pt-4">
            <div className="flex items-center justify-between font-mono text-[10px] text-warmgray-600">
              <span>Session: SECURE / TLS 1.3</span>
              <span>Access Level: ADMIN</span>
              <Link
                to="/auth/login"
                className="uppercase tracking-widest text-warmgray-500 transition-colors hover:text-emerald-400"
              >
                ← Standard login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
