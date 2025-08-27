const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const usuarioRutas = require('./vista/UsuarioRutas');
const productoRutas = require('./vista/ProductoRutas');

app.use('/usuarios', usuarioRutas);
app.use('/productos', productoRutas);

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});