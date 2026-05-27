import { useState } from "react";
import { motion } from "framer-motion";
import Button from "../../components/ui/Button";

const products = [
  { id: 1, name: "Basmati Rice", sku: "RICE-001", price: 180, category: "Grains" },
  { id: 2, name: "Fortune Oil 1L", sku: "OIL-002", price: 120, category: "Oil" },
  { id: 3, name: "Tata Salt 1kg", sku: "SALT-003", price: 25, category: "Essentials" },
  { id: 4, name: "Amul Butter", sku: "BUTTER-004", price: 55, category: "Dairy" },
  { id: 5, name: "Red Label Tea", sku: "TEA-005", price: 95, category: "Beverage" },
  { id: 6, name: "Patanjali Atta 5kg", sku: "ATTA-006", price: 220, category: "Grains" },
  { id: 7, name: "Sugar 1kg", sku: "SUGAR-007", price: 45, category: "Essentials" },
  { id: 8, name: "Moong Dal 1kg", sku: "DAL-008", price: 85, category: "Pulses" },
  { id: 9, name: "Toor Dal 1kg", sku: "DAL-009", price: 90, category: "Pulses" },
  { id: 10, name: "Ghee 1L", sku: "GHEE-010", price: 420, category: "Dairy" },
  { id: 11, name: "Sunflower Oil 5L", sku: "OIL-011", price: 580, category: "Oil" },
  { id: 12, name: "Wheat Flour 5kg", sku: "ATTA-012", price: 190, category: "Grains" },
];

const categories = ["All", "Grains", "Oil", "Essentials", "Dairy", "Beverage", "Pulses"];

export default function POS() {
  const [cart, setCart] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQty = (id, qty) => {
    if (qty <= 0) return removeFromCart(id);
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty } : item))
    );
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <div className="flex h-full gap-6 p-6">
      <div className="flex flex-1 flex-col">
        <div className="mb-6">
          <h1 className="font-display text-2xl font-light tracking-tight text-beige-100">
            Point of Sale
          </h1>
          <p className="mt-1 font-display text-[10px] uppercase tracking-widest text-warmgray-400">
            Select products to add to cart
          </p>
        </div>

        <div className="mb-4 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 font-display text-[10px] uppercase tracking-widest transition-all ${
                activeCategory === cat
                  ? "bg-emerald-400 text-graphite-900"
                  : "border border-graphite-500 text-warmgray-200 hover:border-emerald-400 hover:text-emerald-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid flex-1 grid-cols-1 gap-3 overflow-y-auto pr-2 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <motion.button
              key={product.id}
              onClick={() => addToCart(product)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex flex-col items-start rounded-lg border border-graphite-500 bg-graphite-700 p-4 text-left transition-all hover:border-emerald-400"
            >
              <span className="font-display text-sm font-medium text-beige-100">
                {product.name}
              </span>
              <span className="mt-1 font-mono text-[10px] text-warmgray-400">
                {product.sku}
              </span>
              <span className="mt-2 font-display text-lg font-light text-emerald-400">
                ₹{product.price}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      <div className="flex w-[380px] flex-col border-l border-graphite-500 bg-graphite-900">
        <div className="border-b border-graphite-500 p-4">
          <h2 className="font-display text-lg font-light tracking-tight text-beige-100">
            Cart
          </h2>
          <p className="mt-1 font-display text-[10px] uppercase tracking-widest text-warmgray-400">
            {cart.length} items
          </p>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {cart.length === 0 ? (
            <p className="py-8 text-center font-display text-sm uppercase tracking-widest text-warmgray-400">
              No items added
            </p>
          ) : (
            <div className="space-y-3">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-lg border border-graphite-500 bg-graphite-800 p-3"
                >
                  <div>
                    <p className="font-display text-sm font-medium text-beige-200">
                      {item.name}
                    </p>
                    <p className="font-mono text-[10px] text-warmgray-400">
                      Qty: {item.qty} × ₹{item.price}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQty(item.id, item.qty - 1)}
                      className="w-6 text-xs text-warmgray-400 hover:text-emerald-400"
                    >
                      −
                    </button>
                    <span className="w-6 text-center text-sm text-beige-100">
                      {item.qty}
                    </span>
                    <button
                      onClick={() => updateQty(item.id, item.qty + 1)}
                      className="w-6 text-xs text-warmgray-400 hover:text-emerald-400"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-graphite-500 p-4">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-display text-[10px] uppercase tracking-widest text-warmgray-400">
              Total
            </span>
            <span className="font-display text-2xl font-extralight text-emerald-400">
              ₹{total}
            </span>
          </div>
          <Button variant="primary" className="w-full" disabled={cart.length === 0}>
            Checkout
          </Button>
        </div>
      </div>
    </div>
  );
}