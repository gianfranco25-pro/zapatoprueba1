import { useNavigate } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="text-center animate-fade-in">
        <div className="mb-8">
          <h1 className="text-9xl font-extrabold gradient-text mb-4">404</h1>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Página no encontrada</h2>
          <p className="text-xl text-gray-600 mb-8">
            Lo sentimos, la página que buscas no existe.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-3 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 font-semibold rounded-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <ArrowLeft size={20} />
            Volver
          </button>
          <button
            onClick={() => navigate('/')}
            className="btn-primary"
          >
            <Home size={20} className="mr-2" />
            Ir al Inicio
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
