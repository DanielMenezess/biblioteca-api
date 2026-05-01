const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = 'data/livros.json';
router.get('/', (req, res) => {
  const dados = JSON.parse(fs.readFileSync(path));
  res.json(dados);
});
router.post('/', (req, res) => {
  const dados = JSON.parse(fs.readFileSync(path));
  if (!req.body.titulo) {
    return res.status(400).json({ erro: 'Título obrigatório' });
  }
  const novo = {
    id: Date.now(),
    titulo: req.body.titulo,
    autor: req.body.autor
  };
  dados.push(novo);
  fs.writeFileSync(path, JSON.stringify(dados, null, 2));
  res.status(201).json(novo);
});
module.exports = router;

// 🔹 DELETE (remover)
router.delete('/:id', (req, res) => {
  let dados = JSON.parse(fs.readFileSync(path));

  const index = dados.findIndex(l => l.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({ erro: 'Não encontrado' });
  }

  dados.splice(index, 1);

  fs.writeFileSync(path, JSON.stringify(dados, null, 2));

  res.json({ mensagem: 'Removido com sucesso' });
});

// 🔹 PUT (editar)
router.put('/:id', (req, res) => {
  let dados = JSON.parse(fs.readFileSync(path));

  const index = dados.findIndex(l => l.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({ erro: 'Não encontrado' });
  }

  // atualiza os dados
  dados[index] = {
    ...dados[index],
    titulo: req.body.titulo,
    autor: req.body.autor
  };

  fs.writeFileSync(path, JSON.stringify(dados, null, 2));

  res.json(dados[index]);
});