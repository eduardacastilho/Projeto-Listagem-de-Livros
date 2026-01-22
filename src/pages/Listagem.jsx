import { useEffect, useState } from "react";
import { listarLivros, excluirLivro } from "../data/Services";
import { Card, Button } from "react-bootstrap";


function Listagem() {
  const [livros, setLivros] = useState([]);

useEffect(() => {
  setLivros(listarLivros());
}, []);

 function handleExcluir(titulo) {
    excluirLivro(titulo);
    setLivros(listarLivros());
  }

  
return (
  <div>
      <h2>Listagem de Livros</h2>
 {livros.map((livro, index) => (
  <Card key={index} className="mb-3 p-3">
    <p>
      <strong>{livro.titulo}</strong> — {livro.autor}
    </p>

    <Button
      variant="danger"
      size="sm"
      onClick={() => handleExcluir(livro.titulo)}
    >
      Excluir
    </Button>
  </Card>
))}




    </div>
  );
}

export default Listagem;
