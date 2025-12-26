import React, { Suspense, useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Experience from '../canvas/Experience';
import { useCart } from '../store/useCart';
import { ShoppingCart, ArrowLeft } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const addToCart = useCart(state => state.addToCart);

  useEffect(() => {
    // Force a fresh fetch for the specific product ID
    axios.get(`/api/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.error("Could not fetch product details:", err));
  }, [id]);

  if (!product) return (
    <div className="h-screen flex items-center justify-center font-black animate-pulse text-gray-400">
      LOADING 3D ASSET...
    </div>
  );

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-white">
      {/* High-Resolution 3D Viewer */}
      <div className="w-full lg:w-2/3 bg-gray-50 relative h-[60vh] lg:h-full">
        <Link to="/shop" className="absolute top-8 left-8 z-10 flex items-center gap-2 font-bold text-gray-400 hover:text-black transition-colors">
          <ArrowLeft size={20} /> BACK
        </Link>
        <Experience modelUrl={product.modelUrl} />
      </div>

      {/* Info Panel */}
      <div className="w-full lg:w-1/3 p-12 flex flex-col justify-center">
        <h1 className="text-5xl font-black mb-4 uppercase tracking-tighter">{product.name}</h1>
        <p className="text-gray-400 mb-10 leading-relaxed uppercase font-bold text-sm tracking-widest">
          {product.category} • HD MESH • READY FOR AR
        </p>
        
        <div className="flex items-center justify-between mt-auto pt-10 border-t border-gray-100">
          <span className="text-4xl font-black">${product.price}</span>
          <button 
            onClick={() => { addToCart(product); alert("Added to cart!"); }}
            className="bg-black text-white px-8 py-4 rounded-full font-bold flex items-center gap-3 hover:bg-blue-600 transition-all"
          >
            <ShoppingCart size={20} /> ADD TO CART
          </button>
        </div>
      </div>
    </div>
  );
}
