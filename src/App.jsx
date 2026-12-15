import React, { useState, useEffect } from 'react';
import AdminNavbar from './components/AdminNavbar';
import DashboardView from './components/DashboardView';
import CategoriesView from './components/CategoriesView';
import CategoryFormModal from './components/CategoryFormModal';
import InsightsView from './components/InsightsView';
import InsightFormModal from './components/InsightFormModal';
import SettingsView from './components/SettingsView';
import OrdersView from './components/OrdersView';
import ProductsView from './components/ProductsView';
import ProductFormModal from './components/ProductFormModal';
import OrderDetailModal from './components/OrderDetailModal';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import {
  API_BASE_URL,
  getDashboardStats,
  getAdminProducts,
  createAdminProduct,
  updateAdminProduct,
  deleteAdminProduct,
  getAdminOrders,
  updateAdminOrderStatus,
  deleteAdminOrder,
  getAdminCategories,
  createAdminCategory,
  updateAdminCategory,
  updateAdminCategoryPriority,
  deleteAdminCategory,
  getAdminInsights,
  createAdminInsight,
  updateAdminInsight,
  deleteAdminInsight,
  getAdminSettings,
  updateAdminSettings
} from './api';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const [stats, setStats] = useState(null);

  // Categories state
  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  // Insights state (Gallery & Blogs)
  const [insights, setInsights] = useState([]);
  const [insightsLoading, setInsightsLoading] = useState(false);
  const [isInsightModalOpen, setIsInsightModalOpen] = useState(false);
  const [editingInsight, setEditingInsight] = useState(null);

  // Products state
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(false);
  const [productSearch, setProductSearch] = useState('');
  const [productCategory, setProductCategory] = useState('All');

  // Orders state
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [orderStatusFilter, setOrderStatusFilter] = useState('All');
  const [orderSearch, setOrderSearch] = useState('');

  // Store delivery settings state
  const [storeSettings, setStoreSettings] = useState({
    deliveryCharge: 50,
    freeDeliveryThreshold: 499
  });

  // Modals state
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isOrderDetailOpen, setIsOrderDetailOpen] = useState(false);

  const [connectionError, setConnectionError] = useState('');
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const loadStats = async () => {
    try {
      setConnectionError('');
      const data = await getDashboardStats();
      if (data) setStats(data);
    } catch (e) {
      console.error('Failed to fetch dashboard stats:', e);
      setConnectionError(e.message || 'Could not connect to backend database.');
    }
  };

  const loadCategories = async () => {
    setCategoriesLoading(true);
    try {
      const data = await getAdminCategories();
      setCategories(data);
    } catch (e) {
      console.error('Failed to fetch categories:', e);
      setConnectionError(e.message || 'Could not fetch categories.');
    }
    setCategoriesLoading(false);
  };

  const loadInsights = async () => {
    setInsightsLoading(true);
    try {
      const data = await getAdminInsights();
      setInsights(data);
    } catch (e) {
      console.error('Failed to fetch insights:', e);
    }
    setInsightsLoading(false);
  };

  const loadSettings = async () => {
    try {
      const data = await getAdminSettings();
      if (data) setStoreSettings(data);
    } catch (e) {
      console.error('Failed to fetch store settings:', e);
    }
  };

  const loadProducts = async () => {
    setProductsLoading(true);
    try {
      const data = await getAdminProducts({
        search: productSearch,
        category: productCategory
      });
      setProducts(data);
    } catch (e) {
      console.error('Failed to fetch products:', e);
      setConnectionError(e.message || 'Could not fetch products.');
    }
    setProductsLoading(false);
  };

  const loadOrders = async () => {
    setOrdersLoading(true);
    try {
      const data = await getAdminOrders({
        status: orderStatusFilter,
        search: orderSearch
      });
      setOrders(data);
    } catch (e) {
      console.error('Failed to fetch orders:', e);
      setConnectionError(e.message || 'Could not fetch orders.');
    }
    setOrdersLoading(false);
  };

  useEffect(() => {
    loadStats();
    loadCategories();
    loadInsights();
    loadSettings();
  }, []);

  useEffect(() => {
    if (activeTab === 'products' || activeTab === 'dashboard') loadProducts();
  }, [productSearch, productCategory, activeTab]);

  useEffect(() => {
    if (activeTab === 'orders' || activeTab === 'dashboard') loadOrders();
  }, [orderStatusFilter, orderSearch, activeTab]);

  useEffect(() => {
    if (activeTab === 'categories' || activeTab === 'products') loadCategories();
    if (activeTab === 'insights') loadInsights();
    if (activeTab === 'settings') loadSettings();
  }, [activeTab]);

  const handleRefreshAll = () => {
    setConnectionError('');
    loadStats();
    loadCategories();
    loadInsights();
    loadSettings();
    loadProducts();
    loadOrders();
    showToast('Dashboard & Live Data Refreshed');
  };

  const handleSaveSettings = async (settingsData) => {
    const res = await updateAdminSettings(settingsData);
    if (res.data) setStoreSettings(res.data);
    showToast('Delivery settings updated');
  };

  // Category CRUD & Priority handlers
  const handleSaveCategory = async (categoryData) => {
    if (editingCategory) {
      await updateAdminCategory(editingCategory.id, categoryData);
      showToast(`Category "${categoryData.name}" updated`);
    } else {
      await createAdminCategory(categoryData);
      showToast(`Category "${categoryData.name}" created`);
    }
    loadCategories();
    loadProducts();
    loadStats();
  };

  const handleToggleCategoryPriority = async (cat) => {
    try {
      const nextPrioritized = !cat.isPrioritized;
      await updateAdminCategoryPriority(cat.id, { isPrioritized: nextPrioritized });
      showToast(
        nextPrioritized
          ? `"${cat.name}" prioritized in main storefront bar`
          : `"${cat.name}" moved to More Categories`
      );
      loadCategories();
      loadStats();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleMoveCategoryOrder = async (cat, delta) => {
    const idx = categories.findIndex((c) => c.id === cat.id);
    const swapIdx = idx + delta;
    if (swapIdx < 0 || swapIdx >= categories.length) return;

    const target = categories[swapIdx];
    const currentOrder = cat.priorityOrder ?? idx + 1;
    const targetOrder = target.priorityOrder ?? swapIdx + 1;

    try {
      await Promise.all([
        updateAdminCategoryPriority(cat.id, { priorityOrder: targetOrder === currentOrder ? targetOrder + delta : targetOrder }),
        updateAdminCategoryPriority(target.id, { priorityOrder: currentOrder })
      ]);
      loadCategories();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDeleteCategory = async (cat) => {
    if (!window.confirm(`Delete category "${cat.name}"?`)) return;
    try {
      await deleteAdminCategory(cat.id);
      showToast(`Category "${cat.name}" deleted`);
      loadCategories();
      loadStats();
    } catch (err) {
      alert(err.message);
    }
  };

  // Insight handlers
  const handleSaveInsight = async (insightData) => {
    if (editingInsight) {
      await updateAdminInsight(editingInsight.id, insightData);
      showToast(`${insightData.type} entry updated`);
    } else {
      await createAdminInsight(insightData);
      showToast(`${insightData.type} entry published`);
    }
    loadInsights();
    loadStats();
  };

  const handleDeleteInsight = async (id) => {
    if (!window.confirm('Delete this Gallery / Blog entry?')) return;
    try {
      await deleteAdminInsight(id);
      showToast('Entry deleted');
      loadInsights();
      loadStats();
    } catch (err) {
      alert(err.message);
    }
  };

  // Order handlers
  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      const res = await updateAdminOrderStatus(orderId, newStatus);
      if (res.success) {
        showToast(`Order status updated to "${newStatus}"`);
        loadOrders();
        loadStats();
        if (selectedOrder && selectedOrder.id === orderId) {
          setSelectedOrder(res.data);
        }
      }
    } catch (err) {
      alert(err.message || 'Failed to update order status');
    }
  };

  const handleDeleteOrder = async (orderId) => {
    if (!window.confirm('Are you sure you want to delete this order?')) return;
    try {
      await deleteAdminOrder(orderId);
      showToast('Order deleted');
      loadOrders();
      loadStats();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setIsOrderDetailOpen(true);
  };

  // Product CRUD handlers
  const handleSaveProduct = async (productData) => {
    if (editingProduct) {
      await updateAdminProduct(editingProduct.id, productData);
      showToast('Product updated');
    } else {
      await createAdminProduct(productData);
      showToast('Product created');
    }
    loadProducts();
    loadCategories();
    loadStats();
  };

  const handleDeleteProduct = async (productId) => {
    if (!window.confirm('Delete this product from the catalog?')) return;
    try {
      await deleteAdminProduct(productId);
      showToast('Product deleted');
      loadProducts();
      loadCategories();
      loadStats();
    } catch (err) {
      alert(err.message);
    }
  };

  const prioritizedCount = categories.filter((c) => c.isPrioritized).length;

  return (
    <div className="min-h-screen bg-white text-[#181c18] font-sans flex flex-col">
      <AdminNavbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onRefresh={handleRefreshAll}
        stats={stats}
        categoriesCount={categories.length}
        prioritizedCount={prioritizedCount}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-6">
        {connectionError && (
          <div className="p-4 bg-neutral-50 border border-neutral-300 text-xs text-[#181c18] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-[#3e8914] shrink-0 mt-0.5" />
              <div>
                <strong className="block font-bold uppercase tracking-wider">Backend Connection Notice</strong>
                <p className="mt-0.5 text-[11px]">
                  Target API: <code className="bg-white px-1.5 py-0.5 border border-neutral-200 font-semibold">{API_BASE_URL}</code>
                </p>
                <p className="mt-1 text-[11px] text-neutral-600">{connectionError}</p>
              </div>
            </div>

            <button
              onClick={handleRefreshAll}
              className="px-4 py-2 bg-[#181c18] hover:bg-[#3e8914] text-white font-semibold text-xs uppercase tracking-wider flex items-center gap-1.5 transition whitespace-nowrap"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Retry
            </button>
          </div>
        )}

        {toast && (
          <div className="fixed bottom-6 right-6 z-50 bg-[#181c18] text-white px-5 py-3 shadow-xl flex items-center gap-2 text-xs font-semibold border border-neutral-700">
            <span>{toast}</span>
          </div>
        )}

        {activeTab === 'dashboard' && (
          <DashboardView
            stats={stats}
            onSelectTab={setActiveTab}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onViewOrder={handleViewOrder}
            categoriesCount={categories.length}
            prioritizedCount={prioritizedCount}
          />
        )}

        {activeTab === 'categories' && (
          <CategoriesView
            categories={categories}
            loading={categoriesLoading}
            onAddNew={() => {
              setEditingCategory(null);
              setIsCategoryModalOpen(true);
            }}
            onEdit={(cat) => {
              setEditingCategory(cat);
              setIsCategoryModalOpen(true);
            }}
            onDelete={handleDeleteCategory}
            onTogglePriority={handleToggleCategoryPriority}
            onMoveOrder={handleMoveCategoryOrder}
          />
        )}

        {activeTab === 'insights' && (
          <InsightsView
            insights={insights}
            loading={insightsLoading}
            onAddNew={() => {
              setEditingInsight(null);
              setIsInsightModalOpen(true);
            }}
            onEdit={(item) => {
              setEditingInsight(item);
              setIsInsightModalOpen(true);
            }}
            onDelete={handleDeleteInsight}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsView
            settings={storeSettings}
            onSaveSettings={handleSaveSettings}
          />
        )}

        {activeTab === 'orders' && (
          <OrdersView
            orders={orders}
            loading={ordersLoading}
            statusFilter={orderStatusFilter}
            setStatusFilter={setOrderStatusFilter}
            searchQuery={orderSearch}
            setSearchQuery={setOrderSearch}
            onUpdateStatus={handleUpdateOrderStatus}
            onViewOrder={handleViewOrder}
            onDeleteOrder={handleDeleteOrder}
          />
        )}

        {activeTab === 'products' && (
          <ProductsView
            products={products}
            categories={categories}
            loading={productsLoading}
            searchQuery={productSearch}
            setSearchQuery={setProductSearch}
            categoryFilter={productCategory}
            setCategoryFilter={setProductCategory}
            onAddNew={() => {
              setEditingProduct(null);
              setIsProductModalOpen(true);
            }}
            onEdit={(product) => {
              setEditingProduct(product);
              setIsProductModalOpen(true);
            }}
            onDelete={handleDeleteProduct}
          />
        )}
      </main>

      <CategoryFormModal
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
        initialData={editingCategory}
        onSave={handleSaveCategory}
        nextOrder={categories.length + 1}
      />

      <InsightFormModal
        isOpen={isInsightModalOpen}
        onClose={() => setIsInsightModalOpen(false)}
        initialData={editingInsight}
        onSave={handleSaveInsight}
      />

      <ProductFormModal
        isOpen={isProductModalOpen}
        onClose={() => setIsProductModalOpen(false)}
        initialData={editingProduct}
        onSave={handleSaveProduct}
        categories={categories}
      />

      <OrderDetailModal
        order={selectedOrder}
        isOpen={isOrderDetailOpen}
        onClose={() => setIsOrderDetailOpen(false)}
        onUpdateStatus={handleUpdateOrderStatus}
      />
    </div>
  );
}
