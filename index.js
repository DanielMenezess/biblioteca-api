const express = require('express');
const app = express();
app.use(express.json());
app.use(express.static('public'));
const livrosRoutes = require('./routes/livros');
app.use('/livros', livrosRoutes);
app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});

const emprestimosRoutes = require('./routes/emprestimos');

app.use('/emprestimos', emprestimosRoutes);