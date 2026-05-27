import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Receipt, Boxes, BarChart3, Star, ChevronDown } from "lucide-react";
import { useAuth } from "../store/authStore";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
};

const staggerContainer = {
  animate: {
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
};

function FeatureCard({ icon: Icon, title, description }) {
  return (
    <motion.div 
      className="flex flex-col items-center rounded-lg border border-zinc-800 bg-zinc-900/50 p-6 text-center"
      variants={fadeInUp}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-600/20">
        <Icon className="h-6 w-6 text-emerald-400" />
      </div>
      <h3 className="mb-2 font-display text-lg font-medium text-beige-100">{title}</h3>
      <p className="font-body text-sm text-gray-400">{description}</p>
    </motion.div>
  );
}

function TestimonialCard({ name, role }) {
  return (
    <motion.div 
      className="rounded-lg border border-zinc-800 bg-zinc-900/30 p-6"
      variants={fadeInUp}
    >
      <div className="mb-3 flex">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-emerald-400 text-emerald-400" />
        ))}
      </div>
      <p className="mb-4 font-body text-sm text-gray-300">
        "Streamlined our billing process completely. The GST compliance is flawless."
      </p>
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600/20 font-display text-xs font-bold text-emerald-400">
          {name.charAt(0)}
        </div>
        <div>
          <p className="font-display text-sm font-medium text-beige-100">{name}</p>
          <p className="text-xs text-gray-500">{role}</p>
        </div>
      </div>
    </motion.div>
  );
}

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div 
      className="border-b border-zinc-800"
      variants={fadeInUp}
    >
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-4 text-left"
      >
        <span className="font-display text-sm uppercase tracking-wider text-beige-100">{question}</span>
        <ChevronDown className={`h-4 w-4 text-emerald-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="pb-4 font-body text-sm text-gray-400">
          {answer}
        </div>
      )}
    </motion.div>
  );
}

export default function Landing() {
  const { user, loading, logout } = useAuth();

  if (loading) return null;

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#0A0A0A] text-beige-100">
      {/* Header */}
      <motion.header 
        className="flex items-center justify-between border-b border-zinc-800 px-6 py-4 md:px-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-3">
          <motion.div 
            className="flex h-10 w-10 items-center justify-center bg-emerald-600 font-display text-sm font-bold text-white"
            whileHover={{ rotate: 180, scale: 1.1 }}
            transition={{ duration: 0.3 }}
          >
            GQ
          </motion.div>
          <span className="font-display text-xl font-light tracking-tight">GrocerIQ</span>
        </div>
<motion.nav className="flex items-center gap-4">
          {user ? (
            <>
              <Link to="/dashboard" className="text-xs font-semibold tracking-widest text-gray-400 transition-all hover:text-emerald-400 md:text-sm">
                Dashboard
              </Link>
              <button onClick={handleLogout} className="text-xs font-semibold tracking-widest text-gray-400 transition-all hover:text-emerald-400 md:text-sm">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/auth/login" className="text-xs font-semibold tracking-widest text-gray-400 transition-all hover:text-emerald-400 md:text-sm">
                Log In
              </Link>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link to="/auth/register" className="border border-emerald-600 px-4 py-2 font-display text-xs uppercase tracking-wider text-emerald-400 transition-all hover:bg-emerald-600/10 md:text-sm">
                  Sign Up
                </Link>
              </motion.div>
            </>
          )}
        </motion.nav>
      </motion.header>

      {/* Hero Section */}
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-20 text-center md:px-12">
        <motion.h1 
          className="font-display text-[clamp(2.5rem,6vw,4rem)] font-extralight leading-[0.9] tracking-tighter"
          {...fadeInUp}
        >
          Smart Grocery
          <br />
          <span className="text-emerald-400">Management</span>
        </motion.h1>
        <motion.p 
          className="mt-4 max-w-xl font-body text-gray-400"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Streamline your retail operations with our intuitive dashboard. Manage inventory, process sales, and track customers all in one place.
        </motion.p>
<motion.div
          className="mt-8 flex gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          {user ? (
            <>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link to="/dashboard" className="rounded-lg bg-emerald-600 px-6 py-3 font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-emerald-700">
                  Go to Dashboard
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <button onClick={handleLogout} className="rounded-lg border border-emerald-600 px-6 py-3 font-display text-sm font-semibold uppercase tracking-wider text-emerald-400 transition-all hover:bg-emerald-600/10">
                  Logout
                </button>
              </motion.div>
            </>
          ) : (
            <>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link to="/auth/register" className="rounded-lg bg-emerald-600 px-6 py-3 font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-emerald-700">
                  Get Started
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link to="/auth/login" className="rounded-lg border border-emerald-600 px-6 py-3 font-display text-sm font-semibold uppercase tracking-wider text-emerald-400 transition-all hover:bg-emerald-600/10">
                  Sign In
                </Link>
              </motion.div>
            </>
          )}
        </motion.div>
      </main>

      {/* About Section */}
      <section className="border-t border-zinc-800 bg-[#0D0D0D] py-20">
        <div className="container mx-auto max-w-7xl px-6 md:px-12">
          <motion.h2 
            className="font-display text-3xl font-light tracking-tight text-emerald-400"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            About GrocerIQ
          </motion.h2>
          <motion.p 
            className="mt-4 max-w-2xl font-body text-gray-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            GrocerIQ is designed for modern retail stores who need accuracy at speed. Built with React 19, GSAP animations, and modern UI patterns for an exceptional user experience.
          </motion.p>
          <motion.p 
            className="mt-4 max-w-2xl font-body text-gray-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Our platform handles everything from POS billing to inventory management, with real-time analytics and GST-compliant billing built in.
          </motion.p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="border-t border-zinc-800 py-20">
        <div className="container mx-auto max-w-7xl px-6 md:px-12">
          <motion.h2 
            className="mb-8 font-display text-3xl font-light tracking-tight text-emerald-400"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Key Features
          </motion.h2>
          <motion.div 
            className="grid gap-6 md:grid-cols-3"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <FeatureCard 
              icon={Receipt} 
              title="GST-Compliant Billing" 
              description="Automatic tax calculations with accurate invoicing"
            />
            <FeatureCard 
              icon={Boxes} 
              title="Inventory Tracking" 
              description="Real-time stock levels and low stock alerts"
            />
            <FeatureCard 
              icon={BarChart3} 
              title="Real-Time Analytics" 
              description="Sales insights and performance metrics"
            />
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-t border-zinc-800 bg-[#0D0D0D] py-20">
        <div className="container mx-auto max-w-7xl px-6 md:px-12">
          <motion.h2 
            className="font-display text-3xl font-light tracking-tight text-emerald-400"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            How It Works
          </motion.h2>
          <motion.div 
            className="mt-8 grid gap-6 md:grid-cols-3"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              { step: "1", title: "Sign Up", desc: "Create your account in seconds" },
              { step: "2", title: "Add Products", desc: "Import or manually add your inventory" },
              { step: "3", title: "Start Selling", desc: "Process orders with our intuitive POS" }
            ].map((item) => (
              <motion.div 
                key={item.step} 
                className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-6 text-center"
                variants={fadeInUp}
              >
                <div className="mb-3 inline-flex h-8 w-8 items-center justify-center bg-emerald-600 font-display text-sm font-bold text-white">
                  {item.step}
                </div>
                <h3 className="font-display text-lg font-medium text-beige-100">{item.title}</h3>
                <p className="mt-2 font-body text-sm text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t border-zinc-800 py-20">
        <div className="container mx-auto max-w-7xl px-6 md:px-12">
          <motion.h2 
            className="mb-8 font-display text-3xl font-light tracking-tight text-emerald-400"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Trusted by Retailers
          </motion.h2>
          <motion.div 
            className="grid gap-6 md:grid-cols-3"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <TestimonialCard name="Amit Sharma" role="Grocery Owner" />
            <TestimonialCard name="Priya Mehta" role="Kirana Store" />
            <TestimonialCard name="Rajesh Kumar" role="Supermarket Chain" />
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="border-t border-zinc-800 bg-[#0D0D0D] py-20">
        <div className="container mx-auto max-w-7xl px-6 md:px-12">
          <motion.h2 
            className="font-display text-3xl font-light tracking-tight text-emerald-400"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Pricing
          </motion.h2>
          <motion.div 
            className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 max-w-4xl mx-auto items-stretch"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <motion.div 
              className="flex flex-col justify-between rounded-lg border border-zinc-800 bg-zinc-900/50 p-8"
              variants={fadeInUp}
            >
              <div>
                <h3 className="font-display text-xl font-light text-beige-100">Starter</h3>
                <p className="mt-4 font-display text-4xl font-extralight">
                  ₹999<span className="text-base text-gray-500">/month</span>
                </p>
                <ul className="mt-6 space-y-2 text-sm text-gray-400">
                  <li>• Up to 500 products</li>
                  <li>• POS & Inventory</li>
                  <li>• Basic analytics</li>
                </ul>
              </div>
              <button className="mt-8 w-full rounded-lg border border-emerald-600 py-3 font-display text-sm font-semibold uppercase tracking-wider text-emerald-400 transition-all hover:bg-emerald-600/10">
                Get Started
              </button>
            </motion.div>
            <motion.div 
              className="flex flex-col justify-between rounded-lg border-2 border-emerald-600 bg-zinc-900/50 p-8"
              variants={fadeInUp}
            >
              <div>
                <div className="inline-block bg-emerald-600 px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-white">Recommended</div>
                <h3 className="mt-2 font-display text-xl font-light text-beige-100">Pro</h3>
                <p className="mt-4 font-display text-4xl font-extralight">
                  ₹1999<span className="text-base text-gray-500">/month</span>
                </p>
                <ul className="mt-6 space-y-2 text-sm text-gray-400">
                  <li>• Unlimited products</li>
                  <li>• Advanced analytics</li>
                  <li>• Priority support</li>
                  <li>• Multi-store</li>
                </ul>
              </div>
              <button className="mt-8 w-full rounded-lg bg-emerald-600 py-3 font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-emerald-700">
                Go Pro
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-t border-zinc-800 py-20">
        <div className="container mx-auto max-w-7xl px-6 md:px-12">
          <motion.h2 
            className="mb-8 font-display text-3xl font-light tracking-tight text-emerald-400"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.div 
            className="max-w-3xl"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <FAQItem 
              question="Is it completely GST compliant?" 
              answer="Yes, GrocerIQ generates GST-compliant invoices with accurate tax calculations and supports all GST slabs."
            />
            <FAQItem 
              question="Can I manage multiple stores?" 
              answer="The Pro plan supports multi-store management with centralized inventory and reporting."
            />
            <FAQItem 
              question="Is there a free trial?" 
              answer="We offer a 7-day free trial with full access to all features. No credit card required."
            />
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 bg-[#0A0A0A] py-12">
        <div className="container mx-auto max-w-7xl px-6 md:px-12">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center bg-emerald-600 font-display text-xs font-bold text-white">
                GQ
              </div>
              <span className="font-display text-lg font-light">GrocerIQ</span>
            </div>
<nav className="flex gap-6">
              {user ? (
                <>
                  <Link to="/dashboard" className="text-xs font-semibold tracking-widest text-gray-500 transition-all hover:text-emerald-400 md:text-sm">
                    Dashboard
                  </Link>
                  <button onClick={handleLogout} className="text-xs font-semibold tracking-widest text-gray-500 transition-all hover:text-emerald-400 md:text-sm">
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/auth/login" className="text-xs font-semibold tracking-widest text-gray-500 transition-all hover:text-emerald-400 md:text-sm">
                    Login
                  </Link>
                  <Link to="/auth/register" className="text-xs font-semibold tracking-widest text-gray-500 transition-all hover:text-emerald-400 md:text-sm">
                    Sign Up
                  </Link>
                </>
              )}
            </nav>
          </div>
          <div className="mt-6 border-t border-zinc-800 pt-6 text-center">
            <p className="font-mono text-[10px] text-gray-500">
              © 2025 GrocerIQ. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}