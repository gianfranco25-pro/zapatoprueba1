import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import {
  LayoutDashboard, Package, Store, Users, TrendingUp,
  ClipboardList, Shield, LogOut, Home, DollarSign, ShoppingCart
} from 'lucide-react';
import { PRODUCTOS_MOCK, TIENDAS_MOCK, INVENTARIO_MOCK, VENTAS_MOCK, USUARIOS_MOCK, AUDIT_LOG_MOCK } from '@/utils/mockData';
import { formatCurrency, formatDateTime, formatTimeAgo } from '@/utils/formatters';

const AdminDashboard = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'stores' | 'vendors' | 'sales' | 'audit'>('overview');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Calculate metrics
  const totalSales = VENTAS_MOCK.reduce((sum, v) => sum + v.total, 0);
  const totalProducts = PRODUCTOS_MOCK.length;
  const totalStores = TIENDAS_MOCK.length;
  const totalVendors = USUARIOS_MOCK.filter(u => u.rol === 'vendedor').length;
  const totalInventory = INVENTARIO_MOCK.reduce((sum, inv) => sum + inv.cantidad, 0);

  const metrics = [
    {
      title: 'Ventas Totales',
      value: formatCurrency(totalSales),
      icon: DollarSign,
      color: 'from-green-500 to-emerald-500',
      change: '+18%'
    },
    {
      title: 'Productos',
      value: totalProducts.toString(),
      icon: Package,
      color: 'from-blue-500 to-blue-600',
      change: `${totalInventory} items`
    },
    {
      title: 'Tiendas',
      value: totalStores.toString(),
      icon: Store,
      color: 'from-purple-500 to-purple-600',
      change: 'Activas'
    },
    {
      title: 'Vendedores',
      value: totalVendors.toString(),
      icon: Users,
      color: 'from-orange-500 to-orange-600',
      change: 'Personal'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-xl border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold gradient-text">Panel de Administración</h1>
              <span className="px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-semibold rounded-full">
                Admin
              </span>
            </div>
            
            <div className="flex items-center gap-3">
              <img src={user?.foto} alt={user?.nombre} className="w-10 h-10 rounded-full border-2 border-primary" />
              <button
                onClick={() => navigate('/')}
                className="px-4 py-2 bg-gradient-to-r from-gray-100 to-gray-200 rounded-xl hover:scale-105 transition-all duration-300 flex items-center gap-2"
              >
                <Home size={18} />
                <span className="hidden sm:inline">Inicio</span>
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl hover:scale-105 transition-all duration-300 flex items-center gap-2"
              >
                <LogOut size={18} />
                <span className="hidden sm:inline">Salir</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl p-8 shadow-2xl mb-6 text-white animate-fade-in">
          <h2 className="text-3xl font-bold mb-2">Bienvenido, {user?.nombre}</h2>
          <p className="text-lg opacity-90">Panel de control del sistema ZapatosND1</p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 animate-slide-up">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className="card-modern p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-12 h-12 bg-gradient-to-r ${metric.color} rounded-xl flex items-center justify-center shadow-lg mb-4`}>
                <metric.icon className="text-white" size={24} />
              </div>
              <p className="text-sm font-medium text-gray-600 mb-1">{metric.title}</p>
              <h3 className="text-3xl font-bold text-gray-900">{metric.value}</h3>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-sm font-semibold text-green-600">{metric.change}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Tabs */}
        <div className="card-modern p-2 mb-6 animate-fade-in">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'overview', label: 'Resumen', icon: LayoutDashboard },
              { id: 'products', label: 'Productos', icon: Package },
              { id: 'stores', label: 'Tiendas', icon: Store },
              { id: 'vendors', label: 'Vendedores', icon: Users },
              { id: 'sales', label: 'Ventas', icon: ShoppingCart },
              { id: 'audit', label: 'Auditoría', icon: Shield }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg scale-105'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <tab.icon size={18} />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="animate-fade-in">
          {activeTab === 'overview' && (
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Recent Sales */}
              <div className="card-modern p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <TrendingUp className="text-green-500" />
                  Ventas Recientes
                </h3>
                <div className="space-y-3">
                  {VENTAS_MOCK.slice(-5).reverse().map((venta) => (
                    <div key={venta.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900">{venta.ticketNumero}</div>
                        <div className="text-sm text-gray-500">{venta.vendedorNombre}</div>
                        <div className="text-xs text-gray-400">{formatTimeAgo(venta.fecha)}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold gradient-text">{formatCurrency(venta.total)}</div>
                        <div className="text-xs text-gray-500 capitalize">{venta.metodoPago}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top Products */}
              <div className="card-modern p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Package className="text-blue-500" />
                  Productos Más Vendidos
                </h3>
                <div className="space-y-3">
                  {PRODUCTOS_MOCK.slice(0, 5).map((producto) => (
                    <div key={producto.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                      <img src={producto.imagen} alt={producto.nombre} className="w-16 h-16 object-cover rounded-lg" />
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-gray-900 truncate">{producto.nombre}</div>
                        <div className="text-sm text-gray-500">{producto.marca}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold gradient-text">{formatCurrency(producto.precio)}</div>
                        <div className="text-xs text-gray-500">Stock: {INVENTARIO_MOCK.filter(i => i.productoId === producto.id).reduce((sum, i) => sum + i.cantidad, 0)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div className="card-modern p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Gestión de Productos</h3>
                <button className="btn-primary">
                  <Package className="mr-2" size={18} />
                  Agregar Producto
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {PRODUCTOS_MOCK.map((producto) => (
                  <div key={producto.id} className="p-4 bg-gray-50 rounded-xl hover:shadow-lg transition-all">
                    <img src={producto.imagen} alt={producto.nombre} className="w-full h-40 object-cover rounded-lg mb-3" />
                    <h4 className="font-bold text-gray-900 truncate">{producto.nombre}</h4>
                    <p className="text-sm text-gray-500">{producto.marca}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-bold gradient-text">{formatCurrency(producto.precio)}</span>
                      <span className="text-xs text-gray-500 capitalize">{producto.categoria}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'stores' && (
            <div className="card-modern p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Gestión de Tiendas</h3>
                <button className="btn-primary">
                  <Store className="mr-2" size={18} />
                  Agregar Tienda
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {TIENDAS_MOCK.map((tienda) => (
                  <div key={tienda.id} className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl border-2 border-primary/20">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white font-bold text-xl mb-4 shadow-lg">
                      {tienda.numeroPuesto}
                    </div>
                    <h4 className="font-bold text-gray-900 mb-2">Puesto #{tienda.numeroPuesto}</h4>
                    <p className="text-sm text-gray-600 mb-3">Piso {tienda.piso}</p>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Estado:</span>
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded-lg text-xs font-semibold capitalize">
                          {tienda.estado}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Depósito:</span>
                        <span className="font-semibold">{tienda.tieneDeposito ? 'Sí' : 'No'}</span>
                      </div>
                      <div className="text-xs text-gray-500 mt-3">
                        Vendedor: {tienda.vendedoresAsignados[0] || 'Sin asignar'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'vendors' && (
            <div className="card-modern p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Gestión de Vendedores</h3>
                <button className="btn-primary">
                  <Users className="mr-2" size={18} />
                  Agregar Vendedor
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {USUARIOS_MOCK.filter(u => u.rol === 'vendedor').map((vendedor) => (
                  <div key={vendedor.id} className="p-6 bg-gray-50 rounded-2xl">
                    <div className="flex items-center gap-4 mb-4">
                      <img src={vendedor.foto} alt={vendedor.nombre} className="w-16 h-16 rounded-full border-4 border-white shadow-lg" />
                      <div>
                        <h4 className="font-bold text-gray-900">{vendedor.nombre}</h4>
                        <p className="text-sm text-gray-500">{vendedor.email}</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Tienda:</span>
                        <span className="font-semibold">
                          Piso {TIENDAS_MOCK.find(t => t.id === vendedor.tiendaAsignada)?.piso}, 
                          Puesto #{TIENDAS_MOCK.find(t => t.id === vendedor.tiendaAsignada)?.numeroPuesto}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Ventas:</span>
                        <span className="font-bold gradient-text">
                          {VENTAS_MOCK.filter(v => v.vendedorId === vendedor.id).length}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'sales' && (
            <div className="card-modern p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Historial de Ventas</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Ticket</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Fecha</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Vendedor</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Total</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Método</th>
                    </tr>
                  </thead>
                  <tbody>
                    {VENTAS_MOCK.slice().reverse().map((venta) => (
                      <tr key={venta.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                        <td className="py-3 px-4 font-mono text-sm">{venta.ticketNumero}</td>
                        <td className="py-3 px-4 text-sm">{formatDateTime(venta.fecha)}</td>
                        <td className="py-3 px-4 text-sm">{venta.vendedorNombre}</td>
                        <td className="py-3 px-4 font-bold gradient-text">{formatCurrency(venta.total)}</td>
                        <td className="py-3 px-4">
                          <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full capitalize">
                            {venta.metodoPago}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'audit' && (
            <div className="card-modern p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Shield className="text-primary" />
                Registro de Auditoría
              </h3>
              <div className="space-y-3">
                {AUDIT_LOG_MOCK.slice().reverse().map((log) => (
                  <div key={log.id} className="p-4 bg-gray-50 rounded-xl hover:shadow-md transition-all">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`px-2 py-1 text-xs font-semibold rounded-lg ${
                            log.tipo === 'venta' ? 'bg-green-100 text-green-700' :
                            log.tipo === 'sistema' ? 'bg-blue-100 text-blue-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {log.tipo.toUpperCase()}
                          </span>
                          <span className="text-xs text-gray-500">{formatTimeAgo(log.fecha)}</span>
                        </div>
                        <h4 className="font-semibold text-gray-900">{log.accion}</h4>
                        <p className="text-sm text-gray-600 mt-1">{log.detalles}</p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                          <span>👤 {log.usuarioNombre}</span>
                          <span>🌐 {log.ipAddress}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
