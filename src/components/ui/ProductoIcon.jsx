import { metaProducto } from '@/lib/productos';

/**
 * Emoji del producto, suelto (sin caja) y con sombra suave. Se lee al instante qué producto es.
 * size: 'sm' | 'md' | 'lg'. Úsalo en listas, resumen y detalle.
 */
const SIZES = { sm: 'size-7 text-xl', md: 'size-9 text-[1.625rem]', lg: 'size-14 text-4xl' };

export default function ProductoIcon({ nombre, size = 'md', className = '' }) {
  const { emoji } = metaProducto(nombre);
  return (
    <span className={`perla ${SIZES[size]} ${className}`} role="img" aria-label={nombre}>
      <span aria-hidden>{emoji}</span>
    </span>
  );
}
