export type Role = 'admin' | 'vendedor' | 'cliente';

export interface User {
  id: number;
  nombre: string;
  email: string;
  password: string;
  rol: Role;
  tiendaAsignada?: number;
  direccion?: string;
  foto: string;
}

export interface Tienda {
  id: number;
  numeroPuesto: number;
  piso: number;
  tieneDeposito: boolean;
  estado: 'activo' | 'inactivo';
  vendedoresAsignados: string[];
}

export interface Producto {
  id: number;
  nombre: string;
  marca: string;
  precio: number;
  categoria: 'deportivo' | 'casual' | 'running' | 'urbano';
  genero: 'hombre' | 'mujer' | 'unisex' | 'niño';
  descripcion: string;
  imagen: string;
}

export interface InventarioItem {
  id: string;
  productoId: number;
  tiendaId: number;
  talla: number;
  color: string;
  cantidad: number;
  ubicacion: 'mostrador' | 'deposito';
  qrCode: string;
}

export type MetodoPago = 'efectivo' | 'tarjeta' | 'yape' | 'plin' | 'transferencia';

export interface ItemCarrito {
  inventarioId: string;
  producto: Producto;
  talla: number;
  color: string;
  cantidad: number;
  precio: number;
}

export interface Venta {
  id: string;
  ticketNumero: string;
  fecha: Date;
  vendedorId: number;
  vendedorNombre: string;
  tiendaId: number;
  items: ItemCarrito[];
  subtotal: number;
  total: number;
  metodoPago: MetodoPago;
  qrRecibo: string;
  clienteId?: number;
  clienteNombre?: string;
}

export interface Devolucion {
  id: string;
  ventaOriginalId: string;
  fecha: Date;
  motivo: string;
  tipoDevolucion: 'talla' | 'color' | 'modelo' | 'credito';
  productoOriginal: string;
  productoNuevo?: string;
  vendedorId: number;
  aprobadoPor?: number;
  estado: 'pendiente' | 'aprobada' | 'rechazada';
}

export interface AuditLog {
  id: string;
  fecha: Date;
  usuarioId: number;
  usuarioNombre: string;
  accion: string;
  detalles: string;
  tipo: 'venta' | 'devolucion' | 'inventario' | 'usuario' | 'sistema';
  ipAddress: string;
}
