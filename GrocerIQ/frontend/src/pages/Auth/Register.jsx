import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import NoiseOverlay from "../../components/ui/NoiseOverlay";
import { useAuth } from "../../store/authStore";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    store_name: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register({ ...form, shop_name: form.store_name });
      navigate("/dashboard", { replace: true });
    } catch (err) {
      const msg =
        err.response?.data?.username?.[0] ||
        err.response?.data?.email?.[0] ||
        err.response?.data?.shop_name?.[0] ||
        "Registration failed";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen bg-graphite-900">
      <NoiseOverlay />
      <div className="flex flex-1 items-center justify-center px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-sm"
        >
          <div className="mb-14">
            <div className="mb-3 flex h-12 w-12 items-center justify-center bg-emerald-400 text-base font-bold text-graphite-900">
              G
            </div>
            <h1 className="font-display text-4xl font-light tracking-tighter text-beige-100">
              Join GrocerIQ
            </h1>
            <p className="mt-1.5 font-display text-[11px] uppercase tracking-widest text-warmgray-400">
              Start your digital storefront
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <p className="font-display text-[10px] uppercase tracking-wider text-danger-400">
                {error}
              </p>
            )}

            <Input
              label="Store name"
              value={form.store_name}
              onChange={(e) =>
                setForm({ ...form, store_name: e.target.value })
              }
            />
            <Input
              label="Username"
              value={form.username}
              onChange={(e) =>
                setForm({ ...form, username: e.target.value })
              }
            />
            <Input
              label="Email"
              type="email"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
            />
            <Input
              label="Password"
              type="password"
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={loading}
              className="w-full"
            >
              Create account
            </Button>
          </form>

          <p className="mt-10 text-center font-display text-[10px] uppercase tracking-widest text-warmgray-200">
            Already registered?{" "}
            <Link
              to="/auth/login"
              className="text-emerald-400 hover:text-emerald-300"
            >
              Sign in
            </Link>
          </p>
        </motion.div>
      </div>

      <div className="hidden flex-1 border-l border-graphite-400 bg-graphite-800 lg:flex lg:items-center lg:justify-center">
        <p className="max-w-xs text-center font-display text-5xl font-light leading-tight text-beige-100">
          Modern tools.
          <br />
          <span className="text-emerald-400">Timeless trade.</span>
        </p>
      </div>
    </div>
  );
}
