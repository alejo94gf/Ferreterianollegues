let productos = [];

function crear(producto) {
    productos.push(producto);
}

function obtenerTodos() {
    return productos;
}

function obtenerPorId(id) {
    return productos.find(p => p.IdProducto === id);
}

function obtenerPorNombre(nombre) {
    return productos.filter(p => p.Producto === nombre);
}

function obtenerPorValor(valor) {
    return productos.filter(p => p.ValorUnitario === valor);
}

function actualizar(id, nuevoProducto) {
    const index = productos.findIndex(p => p.IdProducto === id);
    if (index !== -1) productos[index] = nuevoProducto;
}

function eliminar(id) {
    productos = productos.filter(p => p.IdProducto !== id);
}

module.exports = {
    crear,
    obtenerTodos,
    obtenerPorId,
    obtenerPorNombre,
    obtenerPorValor,
    actualizar,
    eliminar
};