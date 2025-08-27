const express = require('express');
const router = express.Router();
const productoCtrl = require('../controlador/ProductoControlador');

router.post('/', productoCtrl.crearProducto);
router.get('/', productoCtrl.obtenerProductos);
router.get('/id/:id', productoCtrl.obtenerProductoPorId);
router.get('/producto/:nombre', productoCtrl.obtenerProductoPorNombre);
router.get('/valor/:valor', productoCtrl.obtenerProductoPorValorUnitario);
router.put('/id/:id', productoCtrl.actualizarProducto);
router.delete('/id/:id', productoCtrl.eliminarProducto);

module.exports = router;