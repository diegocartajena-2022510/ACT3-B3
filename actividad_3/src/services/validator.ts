import { Cliente } from "../models/Cliente";
import { Producto } from "../models/Producto";
import { CategoriaCliente, EstadoCliente } from "../models/ClienteEnums";
import { Categoria, Estado } from "../models/ProductoEnums";

export function validarCliente(cliente: Cliente): void {
    if (!cliente.nombre || !cliente.nombre.trim()) throw new Error("El nombre es obligatorio");
    if (!cliente.apellido || !cliente.apellido.trim()) throw new Error("El apellido es obligatorio.");
    if (isNaN(cliente.edad) || cliente.edad <= 0) throw new Error("La edad debe ser mayor a cero.");
    if (isNaN(cliente.telefono) || cliente.telefono <= 0) throw new Error("numero de telefono no valido");
    if (isNaN(cliente.dpi) || cliente.dpi <= 0) throw new Error("DPI no valido");

    const estadosValidos = Object.values(EstadoCliente) as string[];
    const categoriasValidas = Object.values(CategoriaCliente) as string[];

    if (!estadosValidos.includes(cliente.estado)) {
        throw new Error(`Estado inválido. Valores permitidos: ${estadosValidos.join(", ")}`);
    }
    if (!categoriasValidas.includes(cliente.categoria)) {
        throw new Error(`Categoría inválida. Valores permitidos: ${categoriasValidas.join(", ")}`);
    }
}

export function validarProducto(producto: Producto): void {
    if (!producto.nombre || !producto.nombre.trim()) throw new Error("El nombre es obligatorio.");
    if (isNaN(producto.precio) || producto.precio <= 0) throw new Error("El precio debe ser mayor que cero.");
    if (isNaN(producto.stock) || producto.stock < 0) throw new Error("El stock no puede ser negativo.");

    const estadosValidos = Object.values(Estado) as string[];
    const categoriasValidas = Object.values(Categoria) as string[];

    if (!estadosValidos.includes(producto.estado)) {
        throw new Error(`Estado inválido. Valores permitidos: ${estadosValidos.join(", ")}`);
    }
    if (!categoriasValidas.includes(producto.categoria)) {
        throw new Error(`Categoría inválida. Valores permitidos: ${categoriasValidas.join(", ")}`);
    }
}