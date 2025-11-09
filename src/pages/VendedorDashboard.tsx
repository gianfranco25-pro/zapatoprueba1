import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { useCartStore } from '@/store/cartStore';
import {
  QrCode, Search, ShoppingCart, X, CreditCard, DollarSign,
  TrendingUp, Package, LogOut, RefreshCcw, Home
} from 'lucide-react';
import { PRODUCTOS_MOCK, INVENTARIO_MOCK, VENTAS_MOCK, AUDIT_LOG_MOCK } from '@/utils/mockData';
import { formatCurrency, formatDate } from '@/utils/formatters';
import { generateReceiptQR } from '@/utils/qrGenerator';
import toast, { Toaster } from 'react-hot-toast';
import { ItemCarrito, MetodoPago } from '@/types';

const VendedorDashboard = () => {
  const { user, logout } = useAuthStore();
  const { items, addItem, removeItem, clearCart, getTotal } = useCartStore();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<MetodoPago>('efectivo');
  const [showReceipt, setShowReceipt] = useState(false);
  const [currentSale, setCurrentSale] = useState<any>(null);
  const [qrReceiptData, setQrReceiptData] = useState('');

  // Get vendor's store inventory
  const vendorInventory = INVENTARIO_MOCK.filter(
    inv => inv.tiendaId === user?.tiendaAsignada && inv.cantidad > 0
  );

  const vendorProductsWithInventory = vendorInventory.map(inv => {
    const product = PRODUCTOS_MOCK.find(p => p.id === inv.productoId);
    return { ...inv, producto: product };
  }).filter(item => item.producto);

  const filteredInventory = vendorProductsWithInventory.filter(item =>
    item.producto?.nombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.producto?.marca.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.color.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Calculate today's sales
  const todaySales = VENTAS_MOCK
    .filter(v => v.vendedorId === user?.id && formatDate(v.fecha) === formatDate(new Date()))
    .reduce((sum, v) => sum + v.total, 0);

  const todaySalesCount = VENTAS_MOCK.filter(
    v => v.vendedorId === user?.id && formatDate(v.fecha) === formatDate(new Date())
  ).length;

  const handleAddToCart = (inventarioItem: any) => {
    if (!inventarioItem.producto) return;

    const cartItem: ItemCarrito = {
      inventarioId: inventarioItem.id,
      producto: inventarioItem.producto,
      talla: inventarioItem.talla,
      color: inventarioItem.color,
      cantidad: 1,
      precio: inventarioItem.producto.precio
    };

    addItem(cartItem);
    toast.success(`${inventarioItem.producto.nombre} agregado al carrito`);
  };

  const handleCompleteSale = async () => {
    if (items.length === 0) {
      toast.error('El carrito está vacío');
      return;
    }
    setShowPaymentModal(true);
  };

  const processSale = async () => {
    const saleId = `V-${String(VENTAS_MOCK.length + 1).padStart(5, '0')}`;
    const ticketNumero = `T-2025-${String(VENTAS_MOCK.length + 1).padStart(5, '0')}`;

    const sale = {
      id: saleId,
      ticketNumero,
      fecha: new Date(),
      vendedorId: user!.id,
      vendedorNombre: user!.nombre,
      tiendaId: user!.tiendaAsignada!,
      items: [...items],
      subtotal: getTotal(),
      total: getTotal(),
      metodoPago: selectedPayment,
      qrRecibo: ''
    };

    // Generate QR
    const qrData = await generateReceiptQR(sale);
    sale.qrRecibo = qrData;
    setQrReceiptData(qrData);

    // Update inventory
    items.forEach(item => {
      const invIndex = INVENTARIO_MOCK.findIndex(inv => inv.id === item.inventarioId);
      if (invIndex !== -1) {
        INVENTARIO_MOCK[invIndex].cantidad -= item.cantidad;
      }
    });

    // Add to sales
    VENTAS_MOCK.push(sale);

    // Add audit log
    AUDIT_LOG_MOCK.push({
      id: `AUD-${Date.now()}`,
      fecha: new Date(),
      usuarioId: user!.id,
      usuarioNombre: user!.nombre,
      accion: 'Venta completada',
      detalles: `Ticket ${ticketNumero} por ${formatCurrency(getTotal())}`,
      tipo: 'venta',
      ipAddress: '192.168.1.' + Math.floor(Math.random() * 255)
    });

    setCurrentSale(sale);
    setShowPaymentModal(false);
    setShowReceipt(true);
    clearCart();
    
    toast.success('¡Venta completada exitosamente!');
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const paymentMethods = [
    { id: 'efectivo' as MetodoPago, name: 'Efectivo', icon: DollarSign },
    { id: 'tarjeta' as MetodoPago, name: 'Tarjeta', icon: CreditCard },
    { id: 'yape' as MetodoPago, name: 'Yape', icon: DollarSign },
    { id: 'plin' as MetodoPago, name: 'Plin', icon: DollarSign },
    { id: 'transferencia' as MetodoPago, name: 'Transferencia', icon: CreditCard },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 pb-20 md:pb-4">
      <Toaster position="top-center" />

      {/* Header */}
      <header className="bg-white/90 backdrop-blur-xl border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold gradient-text">Punto de Venta</h1>
              <span className="hidden md:inline px-3 py-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-sm font-semibold rounded-full">
                Activo
              </span>
            </div>
            
            <div className="flex items-center gap-3">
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
        {/* Vendor Info Card */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl p-6 shadow-2xl mb-6 text-white animate-fade-in">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <img src={user?.foto} alt={user?.nombre} className="w-16 h-16 rounded-full border-4 border-white shadow-lg" />
              <div>
                <p className="text-sm opacity-90">Buenos días,</p>
                <h2 className="text-3xl font-bold">{user?.nombre}</h2>
                <p className="text-sm opacity-90">Piso {INVENTARIO_MOCK.find(i => i.tiendaId === user?.tiendaAsignada)?.tiendaId}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
              <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-4 text-center">
                <TrendingUp className="mx-auto mb-2" size={24} />
                <p className="text-sm opacity-90">Ventas Hoy</p>
                <h3 className="text-2xl font-bold">{formatCurrency(todaySales)}</h3>
              </div>
              <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-4 text-center">
                <Package className="mx-auto mb-2" size={24} />
                <p className="text-sm opacity-90">Transacciones</p>
                <h3 className="text-2xl font-bold">{todaySalesCount}</h3>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Products Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Scan Button */}
            <button className="btn-scan animate-scale-in">
              <QrCode size={32} />
              Escanear Código QR
            </button>

            {/* Search */}
            <div className="relative animate-fade-in">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Buscar producto, marca o color..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-modern pl-12"
              />
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredInventory.map((item) => (
                <div key={item.id} className="card-modern p-4 animate-fade-in">
                  <div className="flex gap-4">
                    <img
                      src={item.producto.imagen}
                      alt={item.producto.nombre}
                      className="w-24 h-24 object-cover rounded-xl"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-gray-900 truncate">{item.producto.nombre}</h3>
                      <p className="text-sm text-gray-500">{item.producto.marca}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-lg">
                          Talla {item.talla}
                        </span>
                        <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-semibold rounded-lg">
                          {item.color}
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xl font-bold gradient-text">{formatCurrency(item.producto.precio)}</span>
                        <button
                          onClick={() => handleAddToCart(item)}
                          className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg flex items-center justify-center hover:scale-110 transition-all shadow-lg"
                        >
                          +
                        </button>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Stock: {item.cantidad} unidades</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cart Section */}
          <div className="lg:col-span-1">
            <div className="card-modern p-6 sticky top-24 animate-fade-in">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Carrito</h3>
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full flex items-center justify-center font-bold shadow-lg">
                  {items.length}
                </div>
              </div>

              {items.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingCart className="mx-auto text-gray-300 mb-4" size={64} />
                  <p className="text-gray-500">El carrito está vacío</p>
                  <p className="text-sm text-gray-400 mt-2">Escanea o selecciona productos</p>
                </div>
              ) : (
                <>
                  <div className="space-y-3 mb-6 max-h-96 overflow-y-auto">
                    {items.map((item) => (
                      <div key={item.inventarioId} className="flex gap-3 p-3 bg-gray-50 rounded-xl">
                        <img src={item.producto.imagen} alt={item.producto.nombre} className="w-16 h-16 object-cover rounded-lg" />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-sm truncate">{item.producto.nombre}</h4>
                          <p className="text-xs text-gray-500">Talla {item.talla} · {item.color}</p>
                          <p className="text-sm font-bold gradient-text">{formatCurrency(item.precio)}</p>
                        </div>
                        <button
                          onClick={() => removeItem(item.inventarioId)}
                          className="w-8 h-8 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors flex items-center justify-center"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="border-t-2 border-gray-200 pt-4 mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Subtotal:</span>
                      <span className="font-semibold">{formatCurrency(getTotal())}</span>
                    </div>
                    <div className="flex justify-between items-center text-lg">
                      <span className="font-bold">Total:</span>
                      <span className="text-3xl font-bold gradient-text">{formatCurrency(getTotal())}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleCompleteSale}
                    className="btn-success w-full text-lg"
                  >
                    <CreditCard className="mr-2" size={24} />
                    Completar Venta
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden animate-scale-in">
            <div className="px-6 py-5 bg-gradient-to-r from-blue-500 to-purple-500">
              <h2 className="text-2xl font-bold text-white">Método de Pago</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 gap-3 mb-6">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setSelectedPayment(method.id)}
                    className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                      selectedPayment === method.id
                        ? 'border-primary bg-blue-50 scale-105 shadow-lg'
                        : 'border-gray-200 hover:border-primary/50'
                    }`}
                  >
                    <method.icon className={`mx-auto mb-2 ${selectedPayment === method.id ? 'text-primary' : 'text-gray-400'}`} size={32} />
                    <div className={`text-sm font-semibold ${selectedPayment === method.id ? 'text-primary' : 'text-gray-600'}`}>
                      {method.name}
                    </div>
                  </button>
                ))}
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 font-semibold">Total a Pagar:</span>
                  <span className="text-3xl font-bold gradient-text">{formatCurrency(getTotal())}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowPaymentModal(false)}
                  className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={processSale}
                  className="flex-1 btn-success"
                >
                  Confirmar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Receipt Modal */}
      {showReceipt && currentSale && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
          <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden animate-scale-in receipt-print">
            <div className="px-6 py-5 bg-gradient-to-r from-green-500 to-emerald-500 text-center">
              <h2 className="text-2xl font-bold text-white">¡Venta Exitosa!</h2>
            </div>
            <div className="p-6 font-mono text-sm">
              <div className="text-center mb-4">
                <h2 className="text-2xl font-bold">ZAPATOSND1</h2>
                <p className="text-xs text-gray-600">Sistema de Ventas</p>
              </div>
              <div className="border-t border-b border-dashed border-gray-400 py-3 my-3">
                <p>Ticket #{currentSale.ticketNumero}</p>
                <p>{formatDate(currentSale.fecha)} {new Date(currentSale.fecha).toLocaleTimeString('es-PE')}</p>
                <p>Vendedor: {currentSale.vendedorNombre}</p>
                <p>Método: {currentSale.metodoPago.toUpperCase()}</p>
              </div>
              <div className="space-y-1 mb-3">
                {currentSale.items.map((item: ItemCarrito, index: number) => (
                  <div key={index}>
                    <div className="flex justify-between">
                      <span>{item.producto.nombre}</span>
                      <span>{formatCurrency(item.precio)}</span>
                    </div>
                    <div className="text-xs text-gray-600">Talla {item.talla} · {item.color}</div>
                  </div>
                ))}
              </div>
              <div className="border-t border-dashed border-gray-400 pt-2">
                <div className="flex justify-between font-bold text-lg">
                  <span>TOTAL:</span>
                  <span>{formatCurrency(currentSale.total)}</span>
                </div>
              </div>
              {qrReceiptData && (
                <div className="flex justify-center my-4">
                  <img src={qrReceiptData} alt="QR Recibo" className="w-32 h-32" />
                </div>
              )}
              <p className="text-center text-xs text-gray-600">
                Garantía: 30 días<br />
                ¡Gracias por su compra!
              </p>
            </div>
            <div className="p-6 pt-0 flex gap-3">
              <button
                onClick={() => window.print()}
                className="flex-1 px-4 py-3 bg-blue-500 text-white rounded-xl font-semibold hover:bg-blue-600 transition-colors"
              >
                Imprimir
              </button>
              <button
                onClick={() => setShowReceipt(false)}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-semibold hover:scale-105 transition-all"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VendedorDashboard;
