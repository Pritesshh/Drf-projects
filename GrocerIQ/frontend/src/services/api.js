import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  async (err) => {
    const original = err.config;
    if (err.response?.status === 401 && !original._retry) {
      original._retry = true;
      const refresh = localStorage.getItem("refresh");
      if (refresh) {
        try {
          const { data } = await axios.post("/api/auth/login/refresh/", {
            refresh,
          });
          localStorage.setItem("access", data.access);
          original.headers.Authorization = `Bearer ${data.access}`;
          return api(original);
        } catch {
          localStorage.removeItem("access");
          localStorage.removeItem("refresh");
          window.location.href = "/auth/login";
        }
      }
    }
    return Promise.reject(err);
  }
);

export default api;

export const authAPI = {
  login: (data) => api.post("/auth/login/", data),
  register: (data) => api.post("/auth/register/", data),
  me: () => api.get("/auth/me/"),
};

export const inventoryAPI = {
  products: (params) => api.get("/products/", { params }),
  product: (id) => api.get(`/products/${id}/`),
  createProduct: (data) => api.post("/products/", data),
  updateProduct: (id, data) => api.patch(`/products/${id}/`, data),
  deleteProduct: (id) => api.delete(`/products/${id}/`),
  categories: () => api.get("/categories/"),
  createCategory: (data) => api.post("/categories/", data),
  updateCategory: (id, data) => api.patch(`/categories/${id}/`, data),
  deleteCategory: (id) => api.delete(`/categories/${id}/`),
  stats: () => api.get("/products/stats/"),
  lowStock: () => api.get("/products/low_stock/"),
};

export const customersAPI = {
  list: (params) => api.get("/customers/", { params }),
  detail: (id) => api.get(`/customers/${id}/`),
  create: (data) => api.post("/customers/", data),
  update: (id, data) => api.patch(`/customers/${id}/`, data),
  delete: (id) => api.delete(`/customers/${id}/`),
  orders: (id) => api.get(`/customers/${id}/orders/`),
  stats: () => api.get("/customers/stats/"),
};

export const ordersAPI = {
  list: (params) => api.get("/orders/", { params }),
  detail: (id) => api.get(`/orders/${id}/`),
  create: (data) => api.post("/orders/", data),
  cancel: (id) => api.patch(`/orders/${id}/cancel/`),
  stats: () => api.get("/orders/stats/"),
};

export const reportsAPI = {
  dashboard: () => api.get("/reports/dashboard/"),
  sales: (params) => api.get("/reports/sales/", { params }),
  inventory: () => api.get("/reports/inventory/"),
};

export const adminAPI = {
  analytics: () => api.get("/reports/admin/analytics/"),
  users: (params) => api.get("/auth/admin/users/", { params }),
  userDetail: (id) => api.get(`/auth/admin/users/${id}/`),
  suspendUser: (id) => api.patch(`/auth/admin/users/${id}/suspend/`),
  deleteUser: (id) => api.delete(`/auth/admin/users/${id}/`),
  shops: (params) => api.get("/auth/admin/shops/", { params }),
  shopDetail: (id) => api.get(`/auth/admin/shops/${id}/`),
  suspendShop: (id) => api.patch(`/auth/admin/shops/${id}/suspend/`),
  transactions: (params) => api.get("/reports/admin/transactions/", { params }),
};
