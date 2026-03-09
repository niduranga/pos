import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategories } from './categorySlice';
import { fetchBrands } from './brandSlice';
import { fetchProducts } from './productSlice';
import { Plus, Package, Layers, Tag, Warehouse as WarehouseIcon, Search, MoreVertical, Edit, Trash2 } from 'lucide-react';

function Inventory() {
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.categories);
  const brands = useSelector((state) => state.brands);
  const products = useSelector((state) => state.products);
  
  const [activeTab, setActiveTab] = useState('products');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (activeTab === 'categories') dispatch(fetchCategories());
    if (activeTab === 'brands') dispatch(fetchBrands());
    if (activeTab === 'products') dispatch(fetchProducts());
  }, [dispatch, activeTab]);

  const tabs = [
    { id: 'products', name: 'Products', icon: <Package size={18} />, data: products },
    { id: 'categories', name: 'Categories', icon: <Layers size={18} />, data: categories },
    { id: 'brands', name: 'Brands', icon: <Tag size={18} />, data: brands },
    { id: 'warehouses', name: 'Warehouses', icon: <WarehouseIcon size={18} />, data: { list: [], loading: false } }, // TODO
  ];

  const currentTabData = tabs.find(t => t.id === activeTab).data;

  return (
    <div className="space-y-6 anti-gravity p-2">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold gradient-text">Inventory Management</h2>
          <p className="text-white/50">Manage your products, categories, and stock across warehouses.</p>
        </div>
        <button className="btn-primary flex items-center space-x-2">
          <Plus size={20} />
          <span>Add New {activeTab.slice(0, -1)}</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 p-1 bg-white/5 rounded-2xl w-fit border border-white/5 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              flex items-center space-x-2 px-6 py-2.5 rounded-xl transition-all duration-300 shrink-0
              ${activeTab === tab.id ? 'bg-primary shadow-neon-primary text-white' : 'text-white/40 hover:text-white/70 hover:bg-white/5'}
            `}
          >
            {tab.icon}
            <span className="font-medium">{tab.name}</span>
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="glass-card p-6 border-none min-h-[500px] flex flex-col">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="glass-card bg-white/5 px-4 py-2 flex items-center max-w-md w-full border-none focus-within:ring-1 ring-primary/50 transition-all">
            <Search size={18} className="text-white/30 mr-3" />
            <input 
              type="text" 
              placeholder={`Search ${activeTab}...`} 
              className="bg-transparent border-none outline-none text-white w-full placeholder:text-white/20 text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {currentTabData.loading ? (
          <div className="flex-1 flex flex-col items-center justify-center py-20 animate-pulse">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-white/50">Fetching {activeTab}...</p>
          </div>
        ) : (
          <div className="flex-1 overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-separate border-spacing-y-3 min-w-[800px]">
              <thead>
                <tr className="text-white/30 text-xs font-bold uppercase tracking-widest">
                  <th className="px-6 py-2">Details</th>
                  {activeTab === 'products' && <th className="px-6 py-2">Category</th>}
                  {activeTab === 'products' && <th className="px-6 py-2">Price</th>}
                  <th className="px-6 py-2">Status</th>
                  <th className="px-6 py-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="text-white/80">
                {currentTabData.list && currentTabData.list.length > 0 ? currentTabData.list.map((item) => (
                  <tr key={item.id} className="glass-card hover:bg-white/10 transition-colors group">
                    <td className="px-6 py-4">
                       <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors overflow-hidden">
                             {item.image ? <img src={item.image} alt="" className="w-full h-full object-cover" /> : <Package size={20} className="text-white/20 group-hover:text-primary-glow" />}
                          </div>
                          <div>
                            <div className="font-bold text-white group-hover:text-primary-glow transition-colors">{item.name}</div>
                            <div className="text-xs text-white/30 font-mono">{item.slug || item.code}</div>
                          </div>
                       </div>
                    </td>
                    {activeTab === 'products' && <td className="px-6 py-4 text-white/50 text-sm font-medium">{item.category?.name}</td>}
                    {activeTab === 'products' && <td className="px-6 py-4 font-black text-primary-glow">${item.price}</td>}
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-accent/10 text-accent text-[10px] font-black uppercase tracking-widest rounded-full border border-accent/20">active</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white/20 hover:text-white">
                          <Edit size={16} />
                        </button>
                        <button className="p-2 hover:bg-secondary/10 rounded-lg transition-colors text-white/20 hover:text-secondary">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="5" className="text-center py-20 text-white/10 italic">
                      <div className="flex flex-col items-center">
                         <Layers size={48} className="mb-4 opacity-5" />
                         <p>No {activeTab} found in the grid.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Inventory;
