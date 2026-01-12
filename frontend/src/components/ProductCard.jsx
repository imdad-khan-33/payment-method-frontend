import React from 'react';
import { ShoppingCart, Star } from 'lucide-react';

const ProductCard = ({ product, onBuy }) => {
    return (
        <div className="group relative bg-white rounded-[2rem] p-4 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-gray-100 flex flex-col h-full">
            {/* Badge */}
            {product.bestSeller && (
                <div className="absolute top-6 left-6 z-10 bg-black text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                    Best Seller
                </div>
            )}

            {/* Image Container */}
            <div className="relative aspect-[4/5] rounded-[1.5rem] overflow-hidden bg-gray-50 mb-6">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

            {/* Content */}
            <div className="px-2 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {product.name}
                    </h3>
                    <div className="flex items-center text-yellow-400">
                        <Star size={14} fill="currentColor" />
                        <span className="text-xs text-gray-400 ml-1 font-medium">(4.8)</span>
                    </div>
                </div>

                <p className="text-gray-500 text-sm mb-6 leading-relaxed flex-grow">
                    {product.description || "Premium quality crafted for comfort and durability."}
                </p>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                    <div>
                        <span className="text-xs text-gray-400 uppercase font-bold tracking-wider block">Price</span>
                        <span className="text-2xl font-black text-gray-900">${product.price}</span>
                    </div>
                    <button
                        onClick={() => onBuy(product)}
                        className="bg-black hover:bg-blue-600 text-white p-4 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-blue-200 active:scale-90 group/btn"
                    >
                        <ShoppingCart size={20} className="group-hover/btn:animate-bounce" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
