let livros = [];

function listarLivros() {
  return livros;
}

function adicionarLivro(livro) {
  livros.push(livro);
}

function excluirLivro(titulo) {
  livros = livros.filter((livro) => livro.titulo !== titulo);
}

export { listarLivros, adicionarLivro, excluirLivro };
