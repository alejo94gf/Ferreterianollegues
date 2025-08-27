let usuarios = [];

function crear(usuario) {
    usuarios.push(usuario);
}

function obtenerTodos() {
    return usuarios;
}

function obtenerPorId(id) {
    return usuarios.find(u => u.IdUsuario === id);
}

function obtenerPorDocumento(doc) {
    return usuarios.filter(u => u.Documento === doc);
}

function obtenerPorNombres(nombres) {
    return usuarios.filter(u => u.Nombres === nombres);
}

function obtenerPorTelefono(tel) {
    return usuarios.filter(u => u.Telefono === tel);
}

function actualizar(id, nuevoUsuario) {
    const index = usuarios.findIndex(u => u.IdUsuario === id);
    if (index !== -1) usuarios[index] = nuevoUsuario;
}

function eliminar(id) {
    usuarios = usuarios.filter(u => u.IdUsuario !== id);
}

module.exports = {
    crear,
    obtenerTodos,
    obtenerPorId,
    obtenerPorDocumento,
    obtenerPorNombres,
    obtenerPorTelefono,
    actualizar,
    eliminar
};