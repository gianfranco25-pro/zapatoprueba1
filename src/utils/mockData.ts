import { User, Tienda, Producto, InventarioItem, Venta, Devolucion, AuditLog } from '@/types';
import shoe1 from '@/assets/shoe-1.jpg';
import shoe2 from '@/assets/shoe-2.jpg';
import shoe3 from '@/assets/shoe-3.webp';

export const USUARIOS_MOCK: User[] = [
  {
    id: 1,
    nombre: 'Administrador Principal',
    email: 'admin@zapatosnd1.com',
    password: '123456',
    rol: 'admin',
    foto: 'https://ui-avatars.com/api/?name=Admin&background=3B82F6&color=fff'
  },
  {
    id: 2,
    nombre: 'Juan Pérez',
    email: 'juan@zapatosnd1.com',
    password: '123456',
    rol: 'vendedor',
    tiendaAsignada: 1,
    foto: 'https://ui-avatars.com/api/?name=Juan+Perez&background=10B981&color=fff'
  },
  {
    id: 3,
    nombre: 'Pedro García',
    email: 'pedro@zapatosnd1.com',
    password: '123456',
    rol: 'vendedor',
    tiendaAsignada: 2,
    foto: 'https://ui-avatars.com/api/?name=Pedro+Garcia&background=10B981&color=fff'
  },
  {
    id: 4,
    nombre: 'Ana Martínez',
    email: 'ana@zapatosnd1.com',
    password: '123456',
    rol: 'vendedor',
    tiendaAsignada: 3,
    foto: 'https://ui-avatars.com/api/?name=Ana+Martinez&background=10B981&color=fff'
  },
  {
    id: 5,
    nombre: 'Luis Rodríguez',
    email: 'luis@zapatosnd1.com',
    password: '123456',
    rol: 'vendedor',
    tiendaAsignada: 4,
    foto: 'https://ui-avatars.com/api/?name=Luis+Rodriguez&background=10B981&color=fff'
  },
  {
    id: 6,
    nombre: 'María López',
    email: 'cliente@test.com',
    password: '123456',
    rol: 'cliente',
    direccion: 'Av. Principal 123, Lima',
    foto: 'https://ui-avatars.com/api/?name=Maria+Lopez&background=F59E0B&color=fff'
  }
];

export const TIENDAS_MOCK: Tienda[] = [
  {
    id: 1,
    numeroPuesto: 15,
    piso: 3,
    tieneDeposito: true,
    estado: 'activo',
    vendedoresAsignados: ['Juan Pérez']
  },
  {
    id: 2,
    numeroPuesto: 39,
    piso: 4,
    tieneDeposito: false,
    estado: 'activo',
    vendedoresAsignados: ['Pedro García']
  },
  {
    id: 3,
    numeroPuesto: 17,
    piso: 5,
    tieneDeposito: true,
    estado: 'activo',
    vendedoresAsignados: ['Ana Martínez']
  },
  {
    id: 4,
    numeroPuesto: 18,
    piso: 5,
    tieneDeposito: true,
    estado: 'activo',
    vendedoresAsignados: ['Luis Rodríguez']
  }
];

export const PRODUCTOS_MOCK: Producto[] = [
  {
    id: 1,
    nombre: 'Nike Air Max 2024',
    marca: 'Nike',
    precio: 120,
    categoria: 'deportivo',
    genero: 'hombre',
    descripcion: 'Zapatillas deportivas con tecnología Air Max para máximo confort',
    imagen: shoe1
  },
  {
    id: 2,
    nombre: 'Adidas Superstar Clásicas',
    marca: 'Adidas',
    precio: 95,
    categoria: 'casual',
    genero: 'unisex',
    descripcion: 'Icónicas zapatillas casuales con diseño atemporal',
    imagen: shoe2
  },
  {
    id: 3,
    nombre: 'Puma RS-X Futurista',
    marca: 'Puma',
    precio: 85,
    categoria: 'deportivo',
    genero: 'mujer',
    descripcion: 'Diseño futurista con amortiguación Running System',
    imagen: shoe3
  },
  {
    id: 4,
    nombre: 'Reebok Classic Leather',
    marca: 'Reebok',
    precio: 90,
    categoria: 'casual',
    genero: 'hombre',
    descripcion: 'Zapatillas de cuero premium con estilo retro',
    imagen: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500'
  },
  {
    id: 5,
    nombre: 'New Balance 574 Sport',
    marca: 'New Balance',
    precio: 100,
    categoria: 'deportivo',
    genero: 'unisex',
    descripcion: 'Comodidad y estilo en cada paso',
    imagen: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=500'
  },
  {
    id: 6,
    nombre: 'Vans Old Skool',
    marca: 'Vans',
    precio: 70,
    categoria: 'casual',
    genero: 'unisex',
    descripcion: 'Clásico diseño skate con la icónica raya lateral',
    imagen: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500'
  },
  {
    id: 7,
    nombre: 'Converse Chuck Taylor',
    marca: 'Converse',
    precio: 65,
    categoria: 'casual',
    genero: 'unisex',
    descripcion: 'El icono del calzado urbano',
    imagen: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500'
  },
  {
    id: 8,
    nombre: 'Fila Disruptor II',
    marca: 'Fila',
    precio: 80,
    categoria: 'casual',
    genero: 'mujer',
    descripcion: 'Zapatillas chunky con estilo retro',
    imagen: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500'
  },
  {
    id: 9,
    nombre: 'Under Armour HOVR',
    marca: 'Under Armour',
    precio: 110,
    categoria: 'deportivo',
    genero: 'hombre',
    descripcion: 'Tecnología HOVR para retorno de energía',
    imagen: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500'
  },
  {
    id: 10,
    nombre: 'Asics Gel-Kayano',
    marca: 'Asics',
    precio: 130,
    categoria: 'running',
    genero: 'hombre',
    descripcion: 'Máxima estabilidad para corredores',
    imagen: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=500'
  },
  {
    id: 11,
    nombre: 'Jordan Retro 1',
    marca: 'Nike',
    precio: 150,
    categoria: 'urbano',
    genero: 'unisex',
    descripcion: 'Legado del baloncesto en cada paso',
    imagen: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=500'
  },
  {
    id: 12,
    nombre: 'Skechers D\'Lites',
    marca: 'Skechers',
    precio: 75,
    categoria: 'casual',
    genero: 'mujer',
    descripcion: 'Comodidad todo el día con Memory Foam',
    imagen: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500'
  },
  {
    id: 13,
    nombre: 'Salomon Speedcross',
    marca: 'Salomon',
    precio: 125,
    categoria: 'running',
    genero: 'unisex',
    descripcion: 'Domina cualquier terreno con agarre extremo',
    imagen: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=500'
  },
  {
    id: 14,
    nombre: 'Mizuno Wave Rider',
    marca: 'Mizuno',
    precio: 115,
    categoria: 'running',
    genero: 'hombre',
    descripcion: 'Tecnología Wave para amortiguación suave',
    imagen: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500'
  },
  {
    id: 15,
    nombre: 'Crocs Classic Clog',
    marca: 'Crocs',
    precio: 45,
    categoria: 'casual',
    genero: 'unisex',
    descripcion: 'Máxima comodidad y versatilidad',
    imagen: 'https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=500'
  },
  {
    id: 16,
    nombre: 'Brooks Ghost 14',
    marca: 'Brooks',
    precio: 135,
    categoria: 'running',
    genero: 'mujer',
    descripcion: 'Suavidad y comodidad en cada kilometro',
    imagen: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500'
  },
  {
    id: 17,
    nombre: 'Hoka One One Clifton',
    marca: 'Hoka',
    precio: 140,
    categoria: 'running',
    genero: 'unisex',
    descripcion: 'Máxima amortiguación con peso mínimo',
    imagen: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=500'
  },
  {
    id: 18,
    nombre: 'Timberland 6-Inch',
    marca: 'Timberland',
    precio: 160,
    categoria: 'urbano',
    genero: 'unisex',
    descripcion: 'Bota icónica con estilo y durabilidad',
    imagen: 'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=500'
  },
  {
    id: 19,
    nombre: 'Cat Footwear Colorado',
    marca: 'Caterpillar',
    precio: 105,
    categoria: 'urbano',
    genero: 'hombre',
    descripcion: 'Resistencia y estilo industrial',
    imagen: 'https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=500'
  },
  {
    id: 20,
    nombre: 'Deportivas Infantiles Cute',
    marca: 'Generic Kids',
    precio: 50,
    categoria: 'casual',
    genero: 'niño',
    descripcion: 'Zapatillas cómodas y coloridas para los pequeños',
    imagen: shoe3
  }
];

// Generate inventory items
const colores = ['Negro', 'Blanco', 'Azul', 'Rojo', 'Gris', 'Rosa', 'Verde', 'Amarillo'];
const tallas = [35, 36, 37, 38, 39, 40, 41, 42, 43, 44];

export const INVENTARIO_MOCK: InventarioItem[] = [];

// Generate inventory for each store
TIENDAS_MOCK.forEach(tienda => {
  // Each store gets some products
  const productosEnTienda = PRODUCTOS_MOCK.slice(0, 15); // First 15 products in each store
  
  productosEnTienda.forEach(producto => {
    // Random sizes and colors for each product
    const numVariantes = Math.floor(Math.random() * 3) + 2; // 2-4 variants
    
    for (let i = 0; i < numVariantes; i++) {
      const talla = tallas[Math.floor(Math.random() * tallas.length)];
      const color = colores[Math.floor(Math.random() * colores.length)];
      const ubicacion = Math.random() > 0.5 ? 'mostrador' : 'deposito';
      const cantidad = Math.floor(Math.random() * 10) + 1;
      
      const id = `INV-${producto.id}-${tienda.id}-${talla}-${color.substring(0, 3).toUpperCase()}`;
      
      INVENTARIO_MOCK.push({
        id,
        productoId: producto.id,
        tiendaId: tienda.id,
        talla,
        color,
        cantidad,
        ubicacion,
        qrCode: `ZND1-PROD${String(producto.id).padStart(3, '0')}-${talla}-${color.substring(0, 3).toUpperCase()}-P${tienda.piso}T${tienda.numeroPuesto}-${ubicacion === 'mostrador' ? 'M' : 'D'}`
      });
    }
  });
});

// Sample sales
export const VENTAS_MOCK: Venta[] = [
  {
    id: 'V-00001',
    ticketNumero: 'T-2025-00001',
    fecha: new Date('2025-01-08T10:30:00'),
    vendedorId: 2,
    vendedorNombre: 'Juan Pérez',
    tiendaId: 1,
    items: [
      {
        inventarioId: INVENTARIO_MOCK[0]?.id || 'INV-1',
        producto: PRODUCTOS_MOCK[0],
        talla: 39,
        color: 'Negro',
        cantidad: 1,
        precio: 120
      }
    ],
    subtotal: 120,
    total: 120,
    metodoPago: 'efectivo',
    qrRecibo: 'QR-V-00001'
  }
];

// Sample audit log
export const AUDIT_LOG_MOCK: AuditLog[] = [
  {
    id: 'AUD-00001',
    fecha: new Date('2025-01-08T08:00:00'),
    usuarioId: 2,
    usuarioNombre: 'Juan Pérez',
    accion: 'Inicio de sesión exitoso',
    detalles: 'Login desde navegador Chrome',
    tipo: 'sistema',
    ipAddress: '192.168.1.100'
  },
  {
    id: 'AUD-00002',
    fecha: new Date('2025-01-08T10:30:00'),
    usuarioId: 2,
    usuarioNombre: 'Juan Pérez',
    accion: 'Venta completada',
    detalles: 'Ticket T-2025-00001 por S/ 120.00',
    tipo: 'venta',
    ipAddress: '192.168.1.100'
  }
];

export const DEVOLUCIONES_MOCK: Devolucion[] = [];
