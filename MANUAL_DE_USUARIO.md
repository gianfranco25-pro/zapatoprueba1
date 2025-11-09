# 👟 ZapatosND1 - Sistema de Gestión de Ventas

## 🌟 Bienvenido

Este es un sistema completo de punto de venta (POS) diseñado específicamente para tiendas de calzado con múltiples locales. Incluye gestión de inventario, ventas, devoluciones y auditoría completa.

## 🔐 Cuentas de Prueba

### Administrador
- **Email:** admin@zapatosnd1.com
- **Contraseña:** 123456
- **Acceso:** Panel completo de administración

### Vendedores
1. **Juan Pérez** (Piso 3, Puesto #15)
   - Email: juan@zapatosnd1.com
   - Contraseña: 123456

2. **Pedro García** (Piso 4, Puesto #39)
   - Email: pedro@zapatosnd1.com
   - Contraseña: 123456

3. **Ana Martínez** (Piso 5, Puesto #17)
   - Email: ana@zapatosnd1.com
   - Contraseña: 123456

4. **Luis Rodríguez** (Piso 5, Puesto #18)
   - Email: luis@zapatosnd1.com
   - Contraseña: 123456

### Cliente
- **Email:** cliente@test.com
- **Contraseña:** 123456
- **Acceso:** Tienda pública

## 🎯 Características Principales

### ✨ Diseño Moderno 2025
- Interfaz con glass-morphism y gradientes
- Animaciones suaves y fluidas
- Completamente responsive (móvil, tablet, escritorio)
- Optimizado para pantallas táctiles

### 🏪 Punto de Venta (Vendedores)
- **Botón QR prominente** para escaneo rápido
- Búsqueda de productos en tiempo real
- Carrito intuitivo con resumen visual
- 5 métodos de pago:
  - Efectivo
  - Tarjeta
  - Yape
  - Plin
  - Transferencia
- Generación automática de recibos con QR
- Impresión de tickets térmicos
- Actualización automática de inventario
- Dashboard con métricas del día

### 🔄 Sistema de Devoluciones
- **Validación automática de garantía (30 días)**
- Escaneo de QR del recibo original
- Tipos de cambio:
  - Diferente talla
  - Diferente color
  - Otro modelo
  - Nota de crédito
- Actualización automática de inventario
- Registro en auditoría

### 👨‍💼 Panel de Administración
- Dashboard con métricas globales
- Gestión de productos (20+ productos precargados)
- Gestión de tiendas (4 tiendas activas)
- Gestión de vendedores
- Historial completo de ventas
- Registro de auditoría detallado
- Exportación de reportes

### 📦 Gestión de Inventario
- Stock distribuido en 4 tiendas
- Ubicaciones: Mostrador y Depósito
- Múltiples tallas y colores
- Códigos QR únicos por item
- Actualización en tiempo real

### 🛡️ Seguridad y Auditoría
- Control de acceso basado en roles
- Registro de todas las acciones
- Prevención de privilegios escalados
- Detección de anomalías
- Historial completo de cambios

## 📱 Uso en Dispositivos

### Móvil (Vendedores)
1. Abrir la app en el navegador
2. Iniciar sesión con credenciales de vendedor
3. El botón "ESCANEAR QR" aparece prominente
4. Escanear productos o buscarlos manualmente
5. Revisar carrito en la parte inferior
6. Completar venta y seleccionar método de pago
7. Imprimir o compartir recibo

### Tablet
- Diseño optimizado con split-screen
- Productos en cuadrícula de 3 columnas
- Carrito lateral visible
- Ideal para mostrador

### Escritorio
- Vista completa con sidebar
- Cuadrícula de 4-6 columnas
- Todas las funciones accesibles
- Atajos de teclado

## 🎨 Sistema de Diseño

### Colores
- **Primario:** Azul (#3B82F6)
- **Secundario:** Morado (#8B5CF6)
- **Éxito:** Verde (#10B981)
- **Advertencia:** Ámbar (#F59E0B)
- **Error:** Rojo (#EF4444)

### Componentes
- Botones con gradientes y sombras coloreadas
- Cards con efecto hover elevado
- Inputs con focus animado
- Modales con backdrop blur
- Toasts para notificaciones

## 📊 Datos Mockeados

### Productos
- 20 productos diversos (Nike, Adidas, Puma, etc.)
- Categorías: Deportivo, Casual, Running, Urbano
- Precios desde $45 hasta $160
- Imágenes de alta calidad

### Inventario
- 60+ items distribuidos en las 4 tiendas
- Tallas: 35-44
- 8 colores disponibles
- Stock variable por ubicación

### Ventas
- Ventas de ejemplo de los últimos 7 días
- Diferentes métodos de pago
- Tickets con QR únicos

## 🚀 Flujo de Trabajo

### Venta Típica
1. Vendedor inicia sesión
2. Escanea QR del producto o busca manualmente
3. Producto se agrega al carrito
4. Repite para más productos
5. Click en "Completar Venta"
6. Selecciona método de pago
7. Confirma la venta
8. Recibo se genera con QR
9. Opción de imprimir
10. Inventario se actualiza automáticamente

### Devolución con Garantía
1. Cliente trae producto dentro de 30 días
2. Vendedor escanea QR del recibo
3. Sistema valida automáticamente la garantía
4. Muestra "✅ VÁLIDA (X días restantes)"
5. Selecciona tipo de cambio
6. Sistema actualiza inventario (+1 original, -1 nuevo)
7. Genera nuevo recibo
8. Registra en auditoría

## 💾 Persistencia de Datos

Todos los datos se guardan en `localStorage`:
- Sesión de usuario
- Carrito de compras
- Ventas realizadas
- Cambios en inventario
- Logs de auditoría

## 🔧 Características Técnicas

- **Framework:** React 18 + TypeScript
- **Estilos:** Tailwind CSS con diseño personalizado
- **Routing:** React Router v6 con rutas protegidas
- **Estado:** Zustand con persistencia
- **QR:** qrcode + html5-qrcode
- **Fechas:** date-fns con locale español
- **Notificaciones:** react-hot-toast
- **Íconos:** Lucide React

## 🌐 Idioma

TODO el sistema está en **ESPAÑOL**:
- Interfaz de usuario
- Mensajes y notificaciones
- Formatos de fecha y número
- Nombres de roles y acciones
- Documentación

## 📈 Métricas y Reportes

El sistema rastrea:
- Ventas por vendedor
- Ventas por tienda
- Ventas por día/semana/mes
- Productos más vendidos
- Métodos de pago preferidos
- Inventario bajo
- Historial de cambios

## 🎯 Próximos Pasos

Este es un prototipo completamente funcional. Para producción, considera:
1. Conectar a base de datos real (Supabase/Lovable Cloud)
2. Implementar autenticación real
3. Añadir pasarela de pagos
4. Integrar con impresoras POS
5. Añadir escaneo real de cámaras
6. Implementar notificaciones push
7. Añadir respaldo en la nube

## 💡 Soporte

Este sistema fue diseñado para ser intuitivo y fácil de usar. Todas las acciones tienen feedback visual y las operaciones críticas requieren confirmación.

¡Disfruta tu nuevo sistema de gestión! 🎉
