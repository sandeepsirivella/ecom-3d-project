import { useState, useEffect, Suspense, lazy } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

// Lazy load the 3D canvas to prevent browser crash
const Experience = lazy(() => import('../canvas/Experience'));

export default function Gallery({ searchTerm }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get('/api/products').then(res => setProducts(res.data));
  }, []);

  const filtered = products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-5xl font-black uppercase mb-12 tracking-tighter italic">Collection</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {filtered.map(product => (
          <Link to={`/product/${product._id}`} key={product._id} className="group bg-gray-50 rounded-3xl p-4 hover:shadow-2xl transition-all">
            <div className="aspect-square bg-white rounded-2xl mb-4 overflow-hidden pointer-events-none">
              <Suspense fallback={<div className="h-full w-full bg-gray-100 animate-pulse" />}>
                <Experience modelUrl={product.modelUrl} />
              </Suspense>
            </div>
            <div className="flex justify-between items-center px-2">
              <h3 className="font-bold text-lg uppercase leading-none">{product.name}</h3>
              <p className="text-xl font-black">${product.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
