const express = require('express');
const router = express.Router();
const fs = require('fs');

const path = 'data/emprestimos.json';

// 🔹 GET (listar)
router.get('/', (req, res) => {
  const dados = JSON.parse(fs.readFileSync(path));
  res.json(dados);
});

// 🔹 POST (criar empréstimo)
router.post('/', (req, res) => {
  const dados = JSON.parse(fs.readFileSync(path));

  if (!req.body.livroId || !req.body.aluno) {
    return res.status(400).json({ erro: 'Dados obrigatórios' });
  }

  const novo = {
    id: Date.now(),
    livroId: req.body.livroId,
    aluno: req.body.aluno,
    devolvido: false
  };

  dados.push(novo);

  fs.writeFileSync(path, JSON.stringify(dados, null, 2));

  res.status(201).json(novo);
});

// 🔹 PUT (marcar devolvido)
router.put('/:id', (req, res) => {
  let dados = JSON.parse(fs.readFileSync(path));

  const index = dados.findIndex(e => e.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({ erro: 'Não encontrado' });
  }

  dados[index].devolvido = true;

  fs.writeFileSync(path, JSON.stringify(dados, null, 2));

  res.json(dados[index]);
});

// 🔹 DELETE
router.delete('/:id', (req, res) => {
  let dados = JSON.parse(fs.readFileSync(path));

  const index = dados.findIndex(e => e.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({ erro: 'Não encontrado' });
  }

  dados.splice(index, 1);

  fs.writeFileSync(path, JSON.stringify(dados, null, 2));

  res.json({ mensagem: 'Removido' });
});

module.exports = router;