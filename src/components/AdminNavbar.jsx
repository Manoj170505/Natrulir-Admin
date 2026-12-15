import React from 'react';
import { LayoutDashboard, Package, ShoppingCart, Layers, BookOpen, Settings, ExternalLink, RefreshCw } from 'lucide-react';
import logoIcon from '../assets/logo-icon.png';
import logoWordmark from '../assets/logo-wordmark.png';

export default function AdminNavbar({ activeTab, setActiveTab, onRefresh, stats, categoriesCount = 0, prioritizedCount = 0 }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'categories', label: 'Categories', icon: Layers, badge: `${prioritizedCount}/${categoriesCount}` },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'insights', label: 'Insights', icon: BookOpen },
    { id: 'settings', label: 'Delivery', icon: Settings },
    { id: 'orders', label: 'Orders', icon: ShoppingCart, alert: stats?.statusCounts?.Pending || 0 }
  ];

  return (
    <header className="bg-[#181c18]/95 backdrop-blur-md text-white border-b border-white/15 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 shrink-0">
              <img src={logoIcon} alt="Natrulir emblem" className="h-8 w-8 object-contain" />
              <img src={logoWordmark} alt="Natrulir" className="h-5 w-auto object-contain" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-white/60 border-l border-white/20 pl-2 ml-1 font-semibold">
                Admin
              </span>
            </div>

            <nav className="hidden md:flex items-center gap-1 ml-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-white/15 text-white'
                        : 'text-white/80 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 text-[#a5dc44]" />
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="text-[10px] px-1.5 py-0.5 font-bold bg-white/15 text-white">
                        {item.badge}
                      </span>
                    )}
                    {item.alert > 0 && (
                      <span className="bg-[#3e8914] text-white text-[10px] font-bold px-1.5 py-0.5">
                        {item.alert}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onRefresh}
              className="p-2 border border-white/25 bg-black/20 hover:bg-white/15 text-white transition"
              title="Refresh Live Data"
            >
              <RefreshCw className="w-4 h-4" />
            </button>

            <a
              href="http://localhost:5173"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-neutral-100 text-[#181c18] text-xs font-semibold transition"
            >
              <span>View Storefront</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#3e8914]" />
            </a>
          </div>
        </div>

        <div className="flex md:hidden items-center justify-between pb-3 border-t border-white/15 pt-2 gap-1 overflow-x-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`px-3 py-1.5 text-[11px] uppercase tracking-wider font-semibold whitespace-nowrap border ${
                activeTab === item.id
                  ? 'bg-white text-[#181c18] border-white'
                  : 'bg-white/10 text-white border-white/20'
              }`}
            >
              {item.label}
              {item.alert > 0 ? ` (${item.alert})` : ''}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
