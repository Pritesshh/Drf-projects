import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import gsap from "gsap";
import Button from "../../components/ui/Button";
import CustomCursor from "../../components/ui/CustomCursor";
import { useAuth } from "../../store/authStore";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const containerRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".login-mark", { opacity: 0, scale: 0.8, rotation: -6, duration: 0.7 })
        .from(".login-heading span", {
          opacity: 0, y: 40, rotateX: 15, duration: 0.8, stagger: 0.12
        }, "-=0.3")
        .from(".login-subtitle", { opacity: 0, y: 16, duration: 0.5 }, "-=0.2");
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form);
      navigate("/dashboard", { replace: true });
    } catch {
      setError("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div ref={containerRef} className="relative flex min-h-screen bg-graphite-950">
      <CustomCursor />

      <div className="flex flex-1 flex-col justify-between px-12 py-12 lg:px-16">
        <div className="login-mark flex h-10 w-10 items-center justify-center bg-emerald-400 text-xs font-bold text-graphite-900"
          style={{ willChange: "transform" }}>
          GQ
        </div>

        <div className="max-w-2xl" style={{ perspective: "800px" }}>
          <h1
            ref={headingRef}
            className="login-heading font-display text-[clamp(2.5rem,6vw,5.5rem)] font-extralight leading-[0.78] tracking-tighter text-beige-100"
          >
            <span className="block">Operate</span>
            <span className="block">Your Store</span>
            <span className="block text-emerald-400">Intelligently.</span>
          </h1>
        </div>

        <div className="space-y-1">
          <p className="login-subtitle font-display text-[10px] uppercase tracking-[0.22em] text-warmgray-400">
            GrocerIQ — Retail Operating System
          </p>
          <p className="login-subtitle font-display text-[10px] uppercase tracking-[0.22em] text-warmgray-500">
            v0.2.0
          </p>
        </div>
      </div>

      <div className="flex w-[480px] flex-col border-l border-graphite-600 bg-graphite-900 px-12 py-12 max-lg:w-full max-lg:border-l-0">
        <motion.div
          className="flex flex-1 flex-col justify-center"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08, delayChildren: 1 } },
          }}
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
            }}
            className="mb-12"
          >
            <p className="font-display text-[10px] uppercase tracking-[0.22em] text-warmgray-400">
              Authentication
            </p>
            <h2 className="mt-2 font-display text-2xl font-light tracking-tight text-beige-100">
              Sign in to continue
            </h2>
          </motion.div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <motion.p
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                className="font-display text-[10px] uppercase tracking-wider text-danger-400"
              >
                {error}
              </motion.p>
            )}

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
              }}
              className="input-premium"
            >
              <label className="form-label">Username</label>
              <input
                type="text"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                className={`form-input ${error ? "has-error" : ""}`}
                autoComplete="username"
              />
              <span className="input-line" />
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
              }}
              className="input-premium"
            >
              <label className="form-label">Password</label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className={`form-input ${error ? "has-error" : ""}`}
                autoComplete="current-password"
              />
              <span className="input-line" />
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
              }}
              className="flex items-center justify-between pt-2"
            >
              <label className="flex cursor-pointer items-center gap-2 font-display text-[10px] uppercase tracking-widest text-warmgray-400 transition-colors hover:text-beige-200">
                <input type="checkbox" className="h-3 w-3 appearance-none border border-graphite-400 bg-transparent checked:bg-emerald-400 checked:border-emerald-400" />
                Remember
              </label>
              <Link to="/auth/admin" className="font-display text-[10px] uppercase tracking-widest text-warmgray-500 transition-colors hover:text-emerald-400">
                Admin login
              </Link>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
              }}
            >
              <Button type="submit" variant="primary" size="lg" loading={loading} className="w-full">
                Sign in
              </Button>
            </motion.div>
          </form>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
            }}
            className="mt-10 text-center font-display text-[10px] uppercase tracking-widest text-warmgray-500"
          >
            No account?{" "}
            <Link to="/auth/register" className="text-emerald-400 transition-colors hover:text-emerald-300">
              Register
            </Link>
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}
