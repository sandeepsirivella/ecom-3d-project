import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../store/useCart';
import { CheckCircle } from 'lucide-react';

export default function Success() {
  const clearCart = useCart((state) => state.clearCart);
  useEffect(() => { clearCart(); }, [clearCart]);

  return (
    <div className="h-[80vh] flex flex-col items-center justify-center text-center px-6">
      <div className="bg-green-100 p-8 rounded-full mb-8">
        <CheckCircle size={80} className="text-green-600 animate-bounce" />
      </div>
      <h1 className="text-6xl font-black mb-4 tracking-tighter">ORDER COMPLETE</h1>
      <p className="text-gray-500 text-xl max-w-md mb-12">
        Thank you for your purchase. Your 3D assets are ready for download in your dashboard.
      </p>
      <Link to="/shop" className="bg-black text-white px-12 py-5 rounded-full font-black hover:bg-blue-600 transition-all shadow-2xl">
        CONTINUE SHOPPING
      </Link>
    </div>
  );
}
