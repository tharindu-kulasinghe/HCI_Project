import React from 'react';
import { ArrowLeft, Save, Layers, Settings, Trash2, SlidersHorizontal, ArrowRight, MousePointer2, Box, ShoppingCart } from 'lucide-react';
import furnitureCatalogue from '../data/furnitureCatalogue';

export default function Design2DPage({
  room,
  items,
  selectedId,
  activeCategory,
  setActiveCategory,
  onBack,
  onSave,
  onView3D,
  onDeleteItem,
  onUpdateItem,
  onAddItem
}) {
  const selectedItem = items.find(i => i.id === selectedId);

  const totalPrice = items.reduce((sum, item) => sum + (item.price || 0), 0);

  return (
    <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between">
      <div className="p-4 flex justify-between items-start pointer-events-auto">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="bg-white/90 backdrop-blur hover:bg-white text-gray-700 px-4 py-2 rounded-lg shadow border border-gray-200 flex items-center gap-2 font-medium transition">
            <ArrowLeft size={16} /> Room Setup
          </button>

          <div className="bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-lg flex items-center gap-2">
            <ShoppingCart size={18} className="text-emerald-600" />
            <span className="text-sm font-semibold text-emerald-700">Total:</span>
            <span className="text-lg font-bold text-emerald-800">Rs. {totalPrice.toLocaleString()}</span>
          </div>
        </div>

        <div className="flex gap-2">
          {/* <button onClick={onSave} className="bg-white/90 backdrop-blur hover:bg-white text-gray-700 px-4 py-2 rounded-lg shadow border border-gray-200 flex items-center gap-2 font-medium transition">
            <Save size={16} /> Save
          </button> */}
          <button onClick={() => { onView3D(); }} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg shadow-lg flex items-center gap-2 font-bold transition">
            View in 3D <Layers size={18} />
          </button>
        </div>
      </div>

      {selectedItem && (
        <div className="absolute right-4 top-24 bg-white/95 backdrop-blur p-5 rounded-xl shadow-2xl border border-gray-200 w-72 pointer-events-auto">
          <div className="flex justify-between items-center mb-4 border-b pb-3">
            <label className="text-sm font-bold text-gray-800 capitalize flex items-center gap-2">
              <Settings size={16} className="text-blue-500" /> Edit {selectedItem.name || selectedItem.type}
            </label>
            <button onClick={() => onDeleteItem(selectedItem.id)} className="text-red-500 hover:text-red-700 bg-red-50 p-2 rounded-lg transition" title="Delete Item">
              <Trash2 size={16} />
            </button>
          </div>

          <div className="space-y-5">
            {selectedItem.price && (
              <div className="bg-green-50 text-green-700 px-3 py-2 rounded-lg text-sm font-bold flex justify-between border border-green-100">
                <span>Price</span>
                <span>Rs. {selectedItem.price.toLocaleString()}</span>
              </div>
            )}

            <div>
              <div className="flex justify-between text-xs mb-1 text-gray-600 font-semibold">
                <span className="flex items-center gap-1"><SlidersHorizontal size={12} /> Rotation</span>
                <span>{selectedItem.rotation}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="360"
                step="15"
                value={selectedItem.rotation}
                onChange={(e) => onUpdateItem(selectedItem.id, { rotation: parseInt(e.target.value) })}
                className="w-full accent-blue-600 h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1 text-gray-600 font-semibold">
                <span className="flex items-center gap-1"><Box size={12} /> Scale</span>
                <span>{selectedItem.scale.toFixed(2)}x</span>
              </div>
              <input
                type="range"
                min="0.2"
                max="2"
                step="0.05"
                value={selectedItem.scale}
                onChange={(e) => onUpdateItem(selectedItem.id, { scale: parseFloat(e.target.value) })}
                className="w-full accent-blue-600 h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}

      <div className="bg-white/95 backdrop-blur border-t border-gray-200 p-4 pointer-events-auto shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
        <div className="max-w-4xl mx-auto">

          {!activeCategory ? (
            <>
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Categories</h3>
              <div className="flex gap-4 overflow-x-auto pb-2">
                <button onClick={() => setActiveCategory('tables')} className="flex-1 min-w-[120px] flex flex-col items-center justify-center gap-2 bg-gray-50 border border-gray-200 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 p-4 rounded-xl transition group">
                  <div className="bg-white p-3 rounded-full shadow-sm group-hover:bg-blue-100 transition">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500 group-hover:text-blue-600"><rect x="3" y="11" width="18" height="6" rx="1" /><path d="M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4" /><path d="M5 11H4a2 2 0 0 0-2 2v2h18v-2a2 2 0 0 0-2-2h-1" /></svg>
                  </div>
                  <span className="text-sm font-semibold">Tables</span>
                </button>

                <button onClick={() => setActiveCategory('chairs')} className="flex-1 min-w-[120px] flex flex-col items-center justify-center gap-2 bg-gray-50 border border-gray-200 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 p-4 rounded-xl transition group">
                  <div className="bg-white p-3 rounded-full shadow-sm group-hover:bg-blue-100 transition">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500 group-hover:text-blue-600"><path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" /><path d="M3 11v5a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H7v-2a2 2 0 0 0-4 0Z" /><path d="M5 18v2" /><path d="M19 18v2" /></svg>
                  </div>
                  <span className="text-sm font-semibold">Chairs</span>
                </button>

                <button onClick={() => setActiveCategory('cabinets')} className="flex-1 min-w-[120px] flex flex-col items-center justify-center gap-2 bg-gray-50 border border-gray-200 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 p-4 rounded-xl transition group">
                  <div className="bg-white p-3 rounded-full shadow-sm group-hover:bg-blue-100 transition">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500 group-hover:text-blue-600"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /><path d="M9 21V9" /><circle cx="12" cy="15" r="1" /></svg>
                  </div>
                  <span className="text-sm font-semibold">Cabinets</span>
                </button>

                <button onClick={() => setActiveCategory('sofas')} className="flex-1 min-w-[120px] flex flex-col items-center justify-center gap-2 bg-gray-50 border border-gray-200 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 p-4 rounded-xl transition group">
                  <div className="bg-white p-3 rounded-full shadow-sm group-hover:bg-blue-100 transition">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500 group-hover:text-blue-600"><path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3" /><path d="M2 11v5a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H6v-2a2 2 0 0 0-4 0Z" /><path d="M4 18v2" /><path d="M20 18v2" /></svg>
                  </div>
                  <span className="text-sm font-semibold">Sofas</span>
                </button>

                <button onClick={() => setActiveCategory('beds')} className="flex-1 min-w-[120px] flex flex-col items-center justify-center gap-2 bg-gray-50 border border-gray-200 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 p-4 rounded-xl transition group">
                  <div className="bg-white p-3 rounded-full shadow-sm group-hover:bg-blue-100 transition">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500 group-hover:text-blue-600"><path d="M2 4v16" /><path d="M22 4v16" /><path d="M2 8h20" /><path d="M2 16h20" /><rect x="4" y="8" width="16" height="8" rx="1" /></svg>
                  </div>
                  <span className="text-sm font-semibold">Beds</span>
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-3 mb-3">
                <button onClick={() => setActiveCategory(null)} className="text-gray-500 hover:text-blue-600 bg-gray-100 hover:bg-blue-50 p-1.5 rounded-lg transition" title="Back to Categories">
                  <ArrowLeft size={16} />
                </button>
                <h3 className="text-xs font-bold text-gray-600 uppercase tracking-wider capitalize">{activeCategory} Variants</h3>
              </div>

              <div className="flex gap-3 overflow-x-auto pb-2 px-1">
                {furnitureCatalogue[activeCategory].map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => onAddItem(preset)}
                    className="flex-none w-44 bg-white border border-gray-200 hover:border-blue-400 hover:shadow-lg hover:-translate-y-1 rounded-2xl overflow-hidden transition-all duration-300 group"
                  >
                    <div className="bg-gradient-to-b from-gray-50 to-gray-100 h-32 w-full relative overflow-hidden">
                      <preset.Preview modelPath={preset.modelPath} color={preset.color} />
                    </div>
                    <div className="p-3">
                      <span className="text-sm font-bold block text-gray-800 group-hover:text-blue-600 truncate">{preset.name}</span>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-gray-500 capitalize">{preset.type}</span>
                        <span className="text-sm font-extrabold text-emerald-600">Rs. {preset.price.toLocaleString()}</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}
