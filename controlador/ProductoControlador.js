const Producto = require('../modelo/ProductoModelo');

exports.crearProducto = (req, res) => {
    Producto.crear(req.body);
    res.status(201).send('Producto creado');
};

exports.obtenerProductos = (req, res) => {
    res.json(Producto.obtenerTodos());
};

exports.obtenerProductoPorId = (req, res) => {
    const prod = Producto.obtenerPorId(req.params.id);
    if (!prod) return res.status(404).send('No encontrado');
    res.json(prod);
};

exports.obtenerProductoPorNombre = (req, res) => {
    res.json(Producto.obtenerPorNombre(req.params.nombre));
};

exports.obtenerProductoPorValorUnitario = (req, res) => {
    res.json(Producto.obtenerPorValor(req.params.valor));
};

exports.actualizarProducto = (req, res) => {
    Producto.actualizar(req.params.id, req.body);
    res.send('Producto actualizado');
};

exports.eliminarProducto = (req, res) => {
    Producto.eliminar(req.params.id);
    res.send('Producto eliminado');
};