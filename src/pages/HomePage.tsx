import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { ShoppingCart, User, LogOut, Search, TrendingUp } from 'lucide-react';
import { PRODUCTOS_MOCK } from '@/utils/mockData';
import { formatCurrency } from '@/utils/formatters';

const HomePage = () => {
  const { user, isAuthenticated, logout } = useAuthStore();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = PRODUCTOS_MOCK.filter(p =>
    p.nombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.marca.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-xl border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-extrabold gradient-text">ZapatosND1</h1>
            
            <div className="flex items-center gap-4">
              {isAuthenticated ? (
                <>
                  <div className="flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded-full">
                    <img src={user?.foto} alt={user?.nombre} className="w-8 h-8 rounded-full" />
                    <span className="font-semibold text-gray-700 hidden sm:inline">{user?.nombre}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="px-4 py-2 bg-gradient-to-r from-gray-100 to-gray-200 rounded-xl hover:scale-105 transition-all duration-300 flex items-center gap-2"
                  >
                    <LogOut size={18} />
                    <span className="hidden sm:inline">Salir</span>
                  </button>
                </>
              ) : (
                <button
                  onClick={() => navigate('/login')}
                  className="btn-primary"
                >
                  <User size={18} className="mr-2" />
                  Iniciar Sesión
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full blur-3xl opacity-20 animate-pulse" />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full mb-6 shadow-lg shadow-blue-500/50 animate-fade-in">
            <TrendingUp size={18} />
            <span className="text-sm font-semibold">Nuevas Colecciones 2025</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 animate-slide-up">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Encuentra tu estilo perfecto
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            La mejor selección de zapatillas deportivas y urbanas para toda la familia
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Buscar por marca o modelo..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl shadow-xl border-2 border-transparent focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all duration-300 text-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="container mx-auto px-4 pb-20">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Nuestro Catálogo</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((producto) => (
            <div
              key={producto.id}
              className="group card-modern overflow-hidden cursor-pointer"
            >
              <div className="relative overflow-hidden aspect-square bg-gray-100">
                <img
                  src={producto.imagen}
                  alt={producto.nombre}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-bold rounded-full shadow-lg">
                  Nuevo
                </div>
              </div>
              
              <div className="p-5">
                <div className="text-xs font-semibold text-primary mb-1">{producto.marca}</div>
                <h3 className="font-bold text-lg text-gray-900 mb-1 line-clamp-1">{producto.nombre}</h3>
                <p className="text-sm text-gray-500 mb-3 capitalize">{producto.categoria} · {producto.genero}</p>
                
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold gradient-text">{formatCurrency(producto.precio)}</span>
                  <button className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full flex items-center justify-center hover:scale-110 transition-all shadow-lg shadow-blue-500/50">
                    <ShoppingCart size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold gradient-text mb-4">ZapatosND1</h3>
          <p className="text-gray-400 mb-6">Tu tienda de confianza para calzado deportivo y casual</p>
          <div className="text-sm text-gray-500">
            © 2025 ZapatosND1. Sistema de Gestión Comercial.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
