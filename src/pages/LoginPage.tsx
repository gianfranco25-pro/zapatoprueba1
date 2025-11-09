import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { LogIn, Eye, EyeOff } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuthStore();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (login(email, password)) {
      const user = useAuthStore.getState().user;
      toast.success(`¡Bienvenido de nuevo, ${user?.nombre}!`);
      
      setTimeout(() => {
        if (user?.rol === 'admin') {
          navigate('/admin/dashboard');
        } else if (user?.rol === 'vendedor') {
          navigate('/vendedor/dashboard');
        } else {
          navigate('/');
        }
      }, 500);
    } else {
      toast.error('Correo o contraseña incorrectos');
    }
  };

  const testAccounts = [
    { 
      email: 'admin@zapatosnd1.com', 
      password: '123456', 
      rol: 'Admin', 
      gradient: 'linear-gradient(to right, #3B82F6, #2563EB)'
    },
    { 
      email: 'juan@zapatosnd1.com', 
      password: '123456', 
      rol: 'Vendedor', 
      gradient: 'linear-gradient(to right, #10B981, #059669)'
    },
    { 
      email: 'cliente@test.com', 
      password: '123456', 
      rol: 'Cliente', 
      gradient: 'linear-gradient(to right, #F59E0B, #D97706)'
    },
  ];

  const quickLogin = (email: string, password: string) => {
    setEmail(email);
    setPassword(password);
    setTimeout(() => {
      if (login(email, password)) {
        const user = useAuthStore.getState().user;
        toast.success(`¡Bienvenido de nuevo, ${user?.nombre}!`);
        setTimeout(() => {
          if (user?.rol === 'admin') {
            navigate('/admin/dashboard');
          } else if (user?.rol === 'vendedor') {
            navigate('/vendedor/dashboard');
          } else {
            navigate('/');
          }
        }, 500);
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4 relative overflow-hidden">
      <Toaster position="top-center" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full blur-3xl opacity-20 animate-pulse" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }} />
      
      <div className="relative z-10 w-full max-w-6xl grid md:grid-cols-2 gap-8">
        {/* Login Form */}
        <div className="card-modern p-8 md:p-12 animate-slide-up">
          <div className="mb-8">
            <h1 className="text-4xl font-extrabold gradient-text mb-2">ZapatosND1</h1>
            <p className="text-gray-600">Sistema de Gestión de Ventas</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Correo Electrónico
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-modern"
                placeholder="tu@email.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Contraseña
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-modern pr-12"
                  placeholder="••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn-primary w-full">
              <LogIn className="mr-2" size={20} />
              Iniciar Sesión
            </button>
          </form>
        </div>

        {/* Test Accounts */}
        <div className="space-y-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="card-modern p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Cuentas de Prueba</h3>
            <p className="text-sm text-gray-600 mb-6">
              Haz clic en cualquier cuenta para iniciar sesión automáticamente
            </p>
            
            <div className="space-y-3">
              {testAccounts.map((account, index) => (
                <button
                  key={index}
                  onClick={() => quickLogin(account.email, account.password)}
                  className="w-full p-4 rounded-xl text-left transition-all duration-300 hover:scale-105 hover:shadow-xl text-white group"
                  style={{
                    background: account.gradient
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-lg">{account.rol}</div>
                      <div className="text-sm opacity-90">{account.email}</div>
                      <div className="text-xs opacity-75 mt-1">Contraseña: {account.password}</div>
                    </div>
                    <LogIn className="opacity-0 group-hover:opacity-100 transition-opacity" size={24} />
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="card-modern p-6">
            <h4 className="font-semibold text-gray-900 mb-3">Más Cuentas de Vendedor:</h4>
            <div className="space-y-2 text-sm text-gray-600">
              <div>📧 pedro@zapatosnd1.com (Piso 4, Puesto #39)</div>
              <div>📧 ana@zapatosnd1.com (Piso 5, Puesto #17)</div>
              <div>📧 luis@zapatosnd1.com (Piso 5, Puesto #18)</div>
              <div className="text-xs text-gray-500 mt-2">Todas usan contraseña: 123456</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
