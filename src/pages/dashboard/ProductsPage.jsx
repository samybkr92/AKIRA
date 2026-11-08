import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { Package, Plus, Search, Trash2, X, Sparkles } from 'lucide-react';

export default function ProductsPage() {
  const { products, addProduct, deleteProduct, language } = useAkira();
  const isAr = language === 'ar';
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProd, setNewProd] = useState({
    name: '',
    sku: '',
    category: 'High-Tech',
    price: 4500,
    costPrice: 2400,
    availableStock: 50,
    minThreshold: 10,
    description: ''
  });

  const filtered = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.sku.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newProd.name || !newProd.sku) return;
    addProduct({
      name: newProd.name,
      sku: newProd.sku.toUpperCase(),
      category: newProd.category,
      price: Number(newProd.price),
      costPrice: Number(newProd.costPrice),
      availableStock: Number(newProd.availableStock),
      minThreshold: Number(newProd.minThreshold),
      description: newProd.description || (isAr ? 'منتج جديد تمت إضافته للمتجر.' : 'Produit ajouté manuellement au catalogue marchand.')
    });
    setIsModalOpen(false);
    setNewProd({
      name: '',
      sku: '',
      category: 'High-Tech',
      price: 4500,
      costPrice: 2400,
      availableStock: 50,
      minThreshold: 10,
      description: ''
    });
  };

  return (
    <div className="space-y-8 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3.5 py-1 rounded-full bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/35 text-xs font-semibold flex items-center gap-1.5">
              <Package className="w-3.5 h-3.5" />
              <span>{isAr ? 'مخزون وكتالوج المنتجات' : 'Catalogue Produits COD'}</span>
            </span>
            <span className="text-xs text-[#a69580]">{products.length} {isAr ? 'منتج' : 'Références'}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-[#fbf7f0] tracking-tight mt-2">
            {isAr ? 'المنتجات والمخزون' : 'Catalogue Produits & Stock'}
          </h1>
          <p className="text-xs sm:text-sm text-[#ded2be] mt-1">
            {isAr 
              ? 'إدارة المنتجات، تسعير الدفع عند الاستلام، حساب هوامش الأرباح وتنبيهات نفاد المخزون.' 
              : 'Gestion des articles, prix de vente COD, calcul de marge brute et seuils de réapprovisionnement.'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#a69580] absolute left-3.5 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={isAr ? 'ابحث عن منتج أو رمز...' : 'Rechercher SKU...'}
              className="pl-9 pr-4 rtl:pr-9 rtl:pl-4 py-2.5 rounded-full bg-[#18130e] border border-[#e6b98d]/15 text-[#fbf7f0] text-xs placeholder-[#a69580]/60 outline-none focus:border-[#804d2a] transition"
            />
          </div>

          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#804d2a] to-[#b06f3b] hover:brightness-110 text-[#fbf7f0] text-xs font-bold shadow-lg shadow-[#804d2a]/25 transition-all duration-200 shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{isAr ? 'إضافة منتج جديد' : 'Ajouter un Produit'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((prod) => {
          const margin = (((prod.price - prod.costPrice) / (prod.price || 1)) * 100).toFixed(1);
          return (
            <div 
              key={prod.id} 
              className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-7 space-y-4 shadow-xl relative overflow-hidden group hover:border-[#804d2a]/40 transition-all duration-300"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-mono text-[#c8864e] font-bold bg-[#804d2a]/15 px-2.5 py-0.5 rounded-full border border-[#804d2a]/25">{prod.sku}</span>
                  <h3 className="text-lg font-bold text-[#fbf7f0] tracking-tight mt-2">
                    {prod.name}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs bg-[#18130e] border border-[#e6b98d]/15 text-[#ded2be] font-medium">
                    {prod.category}
                  </span>
                  <button
                    onClick={() => {
                      if (window.confirm(isAr ? `حذف ${prod.name} من المتجر؟` : `Supprimer ${prod.name} du catalogue ?`)) {
                        deleteProduct(prod.id);
                      }
                    }}
                    title={isAr ? "حذف هذا المنتج" : "Supprimer ce produit"}
                    className="p-1.5 rounded-lg text-[#a69580] hover:text-rose-400 hover:bg-rose-500/10 transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <p className="text-xs text-[#ded2be]/80 line-clamp-2 leading-relaxed">
                {prod.description}
              </p>

              <div className="p-4 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)] grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-[#a69580] block text-[11px]">{isAr ? 'سعر البيع COD:' : 'Prix Public COD :'}</span>
                  <div className="text-sm font-bold text-[#c8864e] font-mono mt-0.5">{(prod.price || 0).toLocaleString()} DZD</div>
                </div>
                <div>
                  <span className="text-[#a69580] block text-[11px]">{isAr ? 'سعر التكلفة:' : "Coût d'Achat :"}</span>
                  <div className="text-sm font-bold text-[#ded2be] font-mono mt-0.5">{(prod.costPrice || 0).toLocaleString()} DZD</div>
                </div>
                <div>
                  <span className="text-[#a69580] block text-[11px]">{isAr ? 'المخزون المتوفر:' : 'Stock Vendable :'}</span>
                  <div className={`font-mono font-bold mt-0.5 ${prod.availableStock <= prod.minThreshold ? 'text-rose-400' : 'text-[#c8864e]'}`}>
                    {prod.availableStock} {isAr ? 'قطعة' : 'pièces'}
                  </div>
                </div>
                <div>
                  <span className="text-[#a69580] block text-[11px]">{isAr ? 'هامش الربح:' : 'Marge Brute :'}</span>
                  <div className="text-sm font-bold text-emerald-400 font-mono mt-0.5">+{margin}%</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.2)] rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl relative text-[#fbf7f0]">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 rtl:right-auto rtl:left-5 text-[#a69580] hover:text-[#fbf7f0] cursor-pointer"
            >
              <X size={20} />
            </button>
            <div>
              <span className="text-xs text-[#c8864e] font-bold uppercase tracking-wider">{isAr ? 'إضافة منتج' : 'Catalogue Marchand'}</span>
              <h2 className="text-xl font-bold text-[#fbf7f0] mt-1">
                {isAr ? 'إنشاء منتج جديد' : 'Créer un Nouveau Produit'}
              </h2>
            </div>

            <form onSubmit={handleAddProduct} className="space-y-4 text-xs">
              <div>
                <label className="block text-[#ded2be] mb-1 font-semibold">{isAr ? 'اسم المنتج' : 'Nom du Produit'}</label>
                <input 
                  type="text" 
                  required
                  value={newProd.name}
                  onChange={(e) => setNewProd({...newProd, name: e.target.value})}
                  placeholder="Ex: Écouteurs Sans Fil Pro DZ"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] outline-none focus:border-[#804d2a]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#ded2be] mb-1 font-semibold">{isAr ? 'رمز SKU' : 'Code SKU'}</label>
                  <input 
                    type="text" 
                    required
                    value={newProd.sku}
                    onChange={(e) => setNewProd({...newProd, sku: e.target.value})}
                    placeholder="DZ-TECH-09"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] outline-none focus:border-[#804d2a]"
                  />
                </div>
                <div>
                  <label className="block text-[#ded2be] mb-1 font-semibold">{isAr ? 'الفئة' : 'Catégorie'}</label>
                  <select 
                    value={newProd.category}
                    onChange={(e) => setNewProd({...newProd, category: e.target.value})}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] outline-none focus:border-[#804d2a]"
                  >
                    <option value="High-Tech">High-Tech</option>
                    <option value="Beauté & Soins">Beauté & Soins</option>
                    <option value="Maison & Cuisine">Maison & Cuisine</option>
                    <option value="Mode & Accessoires">Mode & Accessoires</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#ded2be] mb-1 font-semibold">{isAr ? 'سعر البيع (DZD)' : 'Prix Public COD (DZD)'}</label>
                  <input 
                    type="number" 
                    required
                    value={newProd.price}
                    onChange={(e) => setNewProd({...newProd, price: e.target.value})}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] outline-none focus:border-[#804d2a]"
                  />
                </div>
                <div>
                  <label className="block text-[#ded2be] mb-1 font-semibold">{isAr ? 'سعر التكلفة (DZD)' : "Coût d'Achat (DZD)"}</label>
                  <input 
                    type="number" 
                    required
                    value={newProd.costPrice}
                    onChange={(e) => setNewProd({...newProd, costPrice: e.target.value})}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] outline-none focus:border-[#804d2a]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#ded2be] mb-1 font-semibold">{isAr ? 'المخزون المتوفر' : 'Stock Initial'}</label>
                  <input 
                    type="number" 
                    required
                    value={newProd.availableStock}
                    onChange={(e) => setNewProd({...newProd, availableStock: e.target.value})}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] outline-none focus:border-[#804d2a]"
                  />
                </div>
                <div>
                  <label className="block text-[#ded2be] mb-1 font-semibold">{isAr ? 'حد التنبيه' : "Seuil d'Alerte"}</label>
                  <input 
                    type="number" 
                    required
                    value={newProd.minThreshold}
                    onChange={(e) => setNewProd({...newProd, minThreshold: e.target.value})}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] outline-none focus:border-[#804d2a]"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded-full border border-[#e6b98d]/20 text-[#ded2be] hover:bg-white/5"
                >
                  {isAr ? 'إلغاء' : 'Annuler'}
                </button>
                <button 
                  type="submit" 
                  className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#804d2a] to-[#b06f3b] text-[#fbf7f0] font-semibold hover:brightness-110 shadow-lg shadow-[#804d2a]/30"
                >
                  {isAr ? 'حفظ المنتج' : 'Enregistrer Produit'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
