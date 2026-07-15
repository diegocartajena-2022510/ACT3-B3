import { Categoria, Estado } from "./ProductoEnums"

export interface Producto{
    id: number,
    nombre: string,
    descripcion: string,
    precio: number,
    stock: number,
    estado: Estado,
    categoria: Categoria,
    descuento: number
}