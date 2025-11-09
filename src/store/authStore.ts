import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '@/types';
import { USUARIOS_MOCK, AUDIT_LOG_MOCK } from '@/utils/mockData';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: (email: string, password: string) => {
        const user = USUARIOS_MOCK.find(
          u => u.email === email && u.password === password
        );
        
        if (user) {
          // Add audit log
          AUDIT_LOG_MOCK.push({
            id: `AUD-${Date.now()}`,
            fecha: new Date(),
            usuarioId: user.id,
            usuarioNombre: user.nombre,
            accion: 'Inicio de sesión exitoso',
            detalles: `Login como ${user.rol}`,
            tipo: 'sistema',
            ipAddress: '192.168.1.' + Math.floor(Math.random() * 255)
          });
          
          set({ user, isAuthenticated: true });
          return true;
        }
        return false;
      },
      logout: () => {
        set({ user: null, isAuthenticated: false });
      }
    }),
    {
      name: 'auth-storage'
    }
  )
);
