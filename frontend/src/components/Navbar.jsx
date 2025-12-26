import { Link } from 'react-router-dom';
import { Search, ShoppingCart, Box } from 'lucide-react';
import { useCart } from '../store/useCart';

export default function Navbar({ searchTerm, setSearchTerm }) {
  const cart = useCart(state => state.cart);

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-black p-2 rounded-lg group-hover:bg-blue-600 transition-colors">
            <Box className="text-white" size={24} />
          </div>
          <span className="font-black text-2xl tracking-tighter text-gray-900 uppercase">VOX 3D</span>
        </Link>

        {/* Search Bar */}
        <div className="hidden md:flex flex-1 max-w-md mx-10 relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search 3D Models..."
            className="w-full bg-gray-50 border-none rounded-full py-3 pl-12 pr-6 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Navigation Actions */}
        <div className="flex items-center gap-6">
          <Link to="/shop" className="font-bold text-gray-600 hover:text-black transition-colors">SHOP</Link>
          <Link to="/cart" className="relative group p-2">
            <ShoppingCart className="text-gray-900 group-hover:text-blue-600 transition-colors" />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full animate-pulse shadow-lg">
                {cart.length}
              </span>
            )}
          </Link>
          <Link to="/login" className="bg-black text-white px-6 py-2 rounded-full font-bold text-sm hover:scale-105 transition-transform active:scale-95">
            LOGIN
          </Link>
        </div>
      </div>
    </nav>
  );
}
