const Usuario = require('../modelo/UsuarioModelo');

exports.crearUsuario = (req, res) => {
    Usuario.crear(req.body);
    res.status(201).send('Usuario creado');
};

exports.obtenerUsuarios = (req, res) => {
    res.json(Usuario.obtenerTodos());
};

exports.obtenerUsuarioPorId = (req, res) => {
    const user = Usuario.obtenerPorId(req.params.id);
    if (!user) return res.status(404).send('No encontrado');
    res.json(user);
};

exports.obtenerUsuariosPorDocumento = (req, res) => {
    res.json(Usuario.obtenerPorDocumento(req.params.documento));
};

exports.obtenerUsuariosPorNombres = (req, res) => {
    res.json(Usuario.obtenerPorNombres(req.params.nombres));
};

exports.obtenerUsuariosPorTelefono = (req, res) => {
    res.json(Usuario.obtenerPorTelefono(req.params.telefono));
};

exports.actualizarUsuario = (req, res) => {
    Usuario.actualizar(req.params.id, req.body);
    res.send('Usuario actualizado');
};

exports.eliminarUsuario = (req, res) => {
    Usuario.eliminar(req.params.id);
    res.send('Usuario eliminado');
};