const express = require('express');
const router = express.Router();
const usuarioCtrl = require('../controlador/UsuarioControlador');

router.post('/', usuarioCtrl.crearUsuario);
router.get('/', usuarioCtrl.obtenerUsuarios);
router.get('/id/:id', usuarioCtrl.obtenerUsuarioPorId);
router.get('/documento/:documento', usuarioCtrl.obtenerUsuariosPorDocumento);
router.get('/nombres/:nombres', usuarioCtrl.obtenerUsuariosPorNombres);
router.get('/telefono/:telefono', usuarioCtrl.obtenerUsuariosPorTelefono);
router.put('/id/:id', usuarioCtrl.actualizarUsuario);
router.delete('/id/:id', usuarioCtrl.eliminarUsuario);

module.exports = router;