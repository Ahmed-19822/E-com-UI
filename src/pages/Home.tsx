import { Search, ShoppingCart, Menu, Star } from 'lucide-react';
import { products, categories } from '../data';
import { useStore } from '../context/StoreContext';
import { Link } from 'react-router-dom';

const Home = () => {
  const { cart } = useStore();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="flex flex-col min-h-screen bg-white pb-6">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4">
        <button className="p-2 -ml-2">
          <Menu size={24} className="text-gray-800" />
        </button>
        <h1 className="text-xl font-bold text-[#c41e1e]">ShopEase</h1>
        <Link to="/cart" className="relative p-2 -mr-2">
          <ShoppingCart size={24} className="text-gray-800" />
          {cartCount > 0 && (
            <span className="absolute top-1 right-0 bg-[#c41e1e] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
              {cartCount}
            </span>
          )}
        </Link>
      </header>

      {/* Search Bar */}
      <div className="px-6 mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search for products..."
            className="w-full bg-gray-50 border-none rounded-xl py-3 pl-12 pr-4 text-sm focus:ring-1 focus:ring-[#c41e1e]"
          />
        </div>
      </div>

      {/* Hero Banner */}
      <div className="px-6 mb-8">
        <div className="relative h-44 rounded-2xl overflow-hidden bg-orange-100 flex items-center">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500/80 to-transparent z-10"></div>
          <img
            src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=500&auto=format&fit=crop&q=60"
            className="absolute inset-0 w-full h-full object-cover"
            alt="Summer Sale"
          />
          <div className="relative z-20 px-6 py-4 text-white">
            <h2 className="text-2xl font-bold leading-tight">Summer Sale</h2>
            <p className="text-lg font-semibold mt-1">Up to 50% OFF</p>
            <button className="mt-4 bg-white text-orange-600 px-6 py-2 rounded-lg text-sm font-bold shadow-sm">
              Shop Now
            </button>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="mb-8">
        <div className="flex items-center justify-between px-6 mb-4">
          <h3 className="font-bold text-lg">Categories</h3>
          <Link to="/products" className="text-sm font-semibold text-[#c41e1e]">View All</Link>
        </div>
        <div className="flex gap-4 overflow-x-auto px-6 no-scrollbar">
          {categories.map((cat) => (
            <div key={cat.name} className="flex flex-col items-center gap-2 flex-shrink-0">
              <div className="w-16 h-16 rounded-full overflow-hidden border border-gray-100">
                <img src={cat.image} className="w-full h-full object-cover" alt={cat.name} />
              </div>
              <span className="text-xs font-semibold text-gray-700">{cat.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Top Deals */}
      <div>
        <div className="flex items-center justify-between px-6 mb-4">
          <h3 className="font-bold text-lg">Top Deals</h3>
          <Link to="/products" className="text-sm font-semibold text-[#c41e1e]">View All</Link>
        </div>
        <div className="grid grid-cols-2 gap-4 px-6">
          {products.slice(0, 4).map((product) => (
            <Link to="/products" key={product.id} className="flex flex-col gap-2">
              <div className="aspect-[3/4] rounded-xl overflow-hidden bg-gray-100 relative">
                <img src={product.image} className="w-full h-full object-cover" alt={product.name} />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-gray-800 line-clamp-1">{product.name}</h4>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-sm font-bold text-[#c41e1e]">${product.price}</span>
                  <div className="flex items-center gap-1">
                    <Star size={12} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-[10px] font-bold text-gray-500">{product.rating}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
