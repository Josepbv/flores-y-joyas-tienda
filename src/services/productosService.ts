import type { Producto } from '../types/producto';
import datos from '../data/productos.json';

const productos = datos as Producto[];

export async function getProductos(): Promise<Producto[]> {
  return productos;
}

export async function getProductoPorId(id: string): Promise<Producto | undefined> {
  return productos.find((producto) => producto.id === id);
}