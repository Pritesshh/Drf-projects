import { useState } from "react";
import PageTransition from "../../components/ui/PageTransition";

const dummyProducts = [
  { id: 1, name: "Basmati Rice 5kg", sku: "RICE001", category_name: "Grains", price: 450, price_with_gst: 480, gst_slab: 12, stock: 50, unit: "bag", low_stock_threshold: 10, stock_status: "sufficient" },
  { id: 2, name: "Fortune Oil 1L", sku: "OIL001", category_name: "Oils", price: 180, price_with_gst: 201.6, gst_slab: 12, stock: 30, unit: "bottle", low_stock_threshold: 15, stock_status: "sufficient" },
  { id: 3, name: "Tata Salt 1kg", sku: "SALT001", category_name: "Essentials", price: 25, price_with_gst: 28, gst_slab: 12, stock: 100, unit: "pack", low_stock_threshold: 20, stock_status: "overstocked" },
  { id: 4, name: "Amul Butter 500g", sku: "BUTTER001", category_name: "Dairy", price: 220, price_with_gst: 246.4, gst_slab: 12, stock: 25, unit: "pack", low_stock_threshold: 10, stock_status: "sufficient" },
  { id: 5, name: "Red Label Tea 250g", sku: "TEA001", category_name: "Beverages", price: 150, price_with_gst: 168, gst_slab: 12, stock: 40, unit: "pack", low_stock_threshold: 10, stock_status: "sufficient" },
  { id: 6, name: "Patanjali Atta 5kg", sku: "ATTA001", category_name: "Grains", price: 220, price_with_gst: 246.4, gst_slab: 12, stock: 35, unit: "bag", low_stock_threshold: 10, stock_status: "sufficient" },
  { id: 7, name: "Sunflower Oil 5L", sku: "SOIL001", category_name: "Oils", price: 750, price_with_gst: 840, gst_slab: 12, stock: 8, unit: "can", low_stock_threshold: 15, stock_status: "low" },
  { id: 8, name: "Moong Dal 1kg", sku: "DAL001", category_name: "Pulses", price: 120, price_with_gst: 134.4, gst_slab: 12, stock: 12, unit: "pack", low_stock_threshold: 15, stock_status: "low" },
  { id: 9, name: "Sugar 1kg", sku: "SUGAR001", category_name: "Essentials", price: 50, price_with_gst: 56, gst_slab: 12, stock: 20, unit: "pack", low_stock_threshold: 20, stock_status: "sufficient" },
  { id: 10, name: "Toor Dal 1kg", sku: "TDAL001", category_name: "Pulses", price: 140, price_with_gst: 156.8, gst_slab: 12, stock: 5, unit: "pack", low_stock_threshold: 12, stock_status: "low" },
  { id: 11, name: "Ghee 1L", sku: "GHEE001", category_name: "Dairy", price: 550, price_with_gst: 616, gst_slab: 12, stock: 8, unit: "bottle", low_stock_threshold: 10, stock_status: "low" },
  { id: 12, name: "Wheat Flour 5kg", sku: "FLOUR001", category_name: "Grains", price: 200, price_with_gst: 224, gst_slab: 12, stock: 25, unit: "bag", low_stock_threshold: 10, stock_status: "sufficient" },
  { id: 13, name: "Maggi Noodles 75g", sku: "MAGGI001", category_name: "Snacks", price: 15, price_with_gst: 16.8, gst_slab: 12, stock: 200, unit: "pack", low_stock_threshold: 50, stock_status: "overstocked" },
  { id: 14, name: "Colgate Paste 100g", sku: "PASTE001", category_name: "Personal Care", price: 45, price_with_gst: 50.4, gst_slab: 12, stock: 60, unit: "tube", low_stock_threshold: 20, stock_status: "sufficient" },
  { id: 15, name: "Dettol Liquid 500ml", sku: "DETTOL001", category_name: "Personal Care", price: 120, price_with_gst: 134.4, gst_slab: 12, stock: 30, unit: "bottle", low_stock_threshold: 15, stock_status: "sufficient" },
  { id: 16, name: "Parle-G Biscuits 500g", sku: "BISCUIT001", category_name: "Snacks", price: 30, price_with_gst: 33.6, gst_slab: 12, stock: 80, unit: "pack", low_stock_threshold: 20, stock_status: "sufficient" },
  { id: 17, name: "Horlicks 500g", sku: "HORLICKS001", category_name: "Beverages", price: 180, price_with_gst: 201.6, gst_slab: 12, stock: 22, unit: "jar", low_stock_threshold: 10, stock_status: "sufficient" },
  { id: 18, name: "Boost 500g", sku: "BOOST001", category_name: "Beverages", price: 190, price_with_gst: 212.8, gst_slab: 12, stock: 18, unit: "jar", low_stock_threshold: 10, stock_status: "sufficient" },
  { id: 19, name: "Real Juice 1L", sku: "JUICE001", category_name: "Beverages", price: 110, price_with_gst: 123.2, gst_slab: 12, stock: 35, unit: "bottle", low_stock_threshold: 15, stock_status: "sufficient" },
  { id: 20, name: "Yippee Noodles 70g", sku: "YIPPEE001", category_name: "Snacks", price: 12, price_with_gst: 13.44, gst_slab: 12, stock: 150, unit: "pack", low_stock_threshold: 40, stock_status: "overstocked" },
  { id: 21, name: "Kissan Tomato Ketchup 500g", sku: "KETCHUP001", category_name: "Essentials", price: 85, price_with_gst: 95.2, gst_slab: 12, stock: 45, unit: "bottle", low_stock_threshold: 15, stock_status: "sufficient" },
  { id: 22, name: "MDH Haldi 100g", sku: "HALDI001", category_name: "Spices", price: 35, price_with_gst: 39.2, gst_slab: 12, stock: 55, unit: "pack", low_stock_threshold: 15, stock_status: "sufficient" },
  { id: 23, name: "Everest Chhole Masala 50g", sku: "MASALA001", category_name: "Spices", price: 45, price_with_gst: 50.4, gst_slab: 12, stock: 40, unit: "pack", low_stock_threshold: 10, stock_status: "sufficient" },
  { id: 24, name: "Bourn Vita 500g", sku: "BOURNVITA001", category_name: "Beverages", price: 160, price_with_gst: 179.2, gst_slab: 12, stock: 28, unit: "jar", low_stock_threshold: 10, stock_status: "sufficient" },
  { id: 25, name: "Coconut Oil 500ml", sku: "COIL001", category_name: "Oils", price: 180, price_with_gst: 201.6, gst_slab: 12, stock: 32, unit: "bottle", low_stock_threshold: 15, stock_status: "sufficient" },
];

function formatINR(n) {
  return "₹ " + Number(n).toLocaleString("en-IN", { minimumFractionDigits: 2 });
}

export default function Inventory() {
  const [products] = useState(dummyProducts);

  return (
    <PageTransition>
      <div className="mb-6">
        <p className="font-display text-[10px] uppercase tracking-[0.22em] text-warmgray-400">
          Warehouse Management
        </p>
        <h1 className="mt-1 font-display text-[clamp(1.6rem,3vw,2.8rem)] font-light leading-[0.88] tracking-tighter text-beige-100">
          Product
          <br />
          <span className="text-emerald-400">Inventory.</span>
        </h1>
      </div>

      <div className="border border-graphite-400 bg-graphite-800">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-graphite-400 bg-graphite-600/50">
                <th className="px-5 py-3 text-left font-display text-[10px] font-medium uppercase tracking-widest text-warmgray-400">Product</th>
                <th className="px-5 py-3 text-left font-display text-[10px] font-medium uppercase tracking-widest text-warmgray-400">SKU</th>
                <th className="px-5 py-3 text-left font-display text-[10px] font-medium uppercase tracking-widest text-warmgray-400">Category</th>
                <th className="px-5 py-3 text-left font-display text-[10px] font-medium uppercase tracking-widest text-warmgray-400">Price</th>
                <th className="px-5 py-3 text-left font-display text-[10px] font-medium uppercase tracking-widest text-warmgray-400">Stock</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-b border-graphite-500 hover:bg-graphite-600/60">
                  <td className="px-5 py-3.5 font-display text-sm font-medium text-beige-200">{product.name}</td>
                  <td className="px-5 py-3.5 font-mono text-[11px] text-warmgray-300">{product.sku}</td>
                  <td className="px-5 py-3.5 font-display text-xs text-warmgray-400">{product.category_name}</td>
                  <td className="px-5 py-3.5 font-mono text-xs text-beige-200">{formatINR(product.price_with_gst)}</td>
                  <td className="px-5 py-3.5">
                    <span className={product.stock <= product.low_stock_threshold ? "text-warning-300" : "text-beige-200"}>
                      {product.stock} {product.unit}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="border-t border-graphite-400 px-5 py-2.5">
          <p className="font-mono text-[10px] text-warmgray-500">{products.length} products</p>
        </div>
      </div>
    </PageTransition>
  );
}