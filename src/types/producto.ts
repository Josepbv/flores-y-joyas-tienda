export type Categoria = 'pendientes' | 'collares' | 'pulseras' | 'anillos';

export interface Producto {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;      // en céntimos: 1250 = 12,50 €
  categoria: Categoria;
  imagenes: string[];
  stock: number;
}