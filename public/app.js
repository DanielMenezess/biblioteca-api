function listar() {
  fetch('/livros')
    .then(res => res.json())
    .then(data => {
      const lista = document.getElementById('lista');
      lista.innerHTML = '';

      data.forEach(l => {
        lista.innerHTML += `
          <li>
            ${l.titulo} - ${l.autor}
            <button onclick="editar(${l.id}, '${l.titulo}', '${l.autor}')">✏️</button>
            <button onclick="remover(${l.id})">❌</button>
          </li>
        `;
      });
    });
}

function criar() {
  const titulo = document.getElementById('titulo').value;
  const autor = document.getElementById('autor').value;

  fetch('/livros', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ titulo, autor })
  }).then(() => {
    listar();
  });
}

// carrega automaticamente
listar();

function remover(id) {
  fetch('/livros/' + id, {
    method: 'DELETE'
  }).then(() => {
    listar();
  });
}

function editar(id, tituloAtual, autorAtual) {
  const novoTitulo = prompt("Novo título:", tituloAtual);
  const novoAutor = prompt("Novo autor:", autorAtual);

  fetch('/livros/' + id, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      titulo: novoTitulo,
      autor: novoAutor
    })
  }).then(() => {
    listar();
  });
}

// 🔥 AGORA FORA DA FUNÇÃO (IMPORTANTE)

function listarEmprestimos() {
  fetch('/emprestimos')
    .then(res => res.json())
    .then(data => {
      const lista = document.getElementById('listaEmprestimos');
      lista.innerHTML = '';

      data.forEach(e => {
        lista.innerHTML += `
          <li>
            Livro ID: ${e.livroId} - ${e.aluno} 
            (${e.devolvido ? 'Devolvido' : 'Em aberto'})
          </li>
        `;
      });
    });
}

function criarEmprestimo() {
  const livroId = document.getElementById('livroId').value;
  const aluno = document.getElementById('aluno').value;

  fetch('/emprestimos', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ livroId, aluno })
  })
  .then(res => res.json())
  .then(() => {
    listarEmprestimos();
  });
}

// carregar também
listarEmprestimos();