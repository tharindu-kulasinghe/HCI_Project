import React from 'react';
import { ArrowLeft, MousePointer2, ShoppingCart } from 'lucide-react';

export default function Design3DPage({ onBack, items }) {
  const totalPrice = items.reduce((sum, item) => sum + (item.price || 0), 0);

  return (
    <div className="absolute inset-0 pointer-events-none z-10">
      <div className="p-4 flex justify-between items-start pointer-events-auto">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="bg-gray-800/90 backdrop-blur hover:bg-gray-900 text-white px-5 py-2.5 rounded-lg shadow-lg flex items-center gap-2 font-medium transition">
            <ArrowLeft size={18} /> Back to 2D Layout
          </button>

          <div className="bg-emerald-600/90 backdrop-blur border border-emerald-500 px-4 py-2 rounded-lg flex items-center gap-2">
            <ShoppingCart size={18} className="text-white" />
            <span className="text-sm font-semibold text-white">Total:</span>
            <span className="text-lg font-bold text-white">Rs. {totalPrice.toLocaleString()}</span>
          </div>
        </div>

        <div className="bg-gray-800/80 backdrop-blur text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2 shadow-lg">
          <MousePointer2 size={14} /> Drag to rotate camera
        </div>
      </div>
    </div>
  );
}
