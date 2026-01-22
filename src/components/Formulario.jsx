import { useState } from "react";
import { adicionarLivro } from "../data/Services";
import ModalConfirmacao from "./ModalConfirmação";
import { Form, Button, Card } from "react-bootstrap";

function Formulario() {
  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");
  const [showModal, setShowModal] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    const livro = {
      titulo,
      autor
    };

    adicionarLivro(livro);

    setTitulo("");
    setAutor("");
    setShowModal(true);
  }

  return (
    <Card className="pm-4">
      <h2 className="text-center mb-3">Cadastro de Livros</h2>

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-1">
          <Form.Label>Título do livro</Form.Label>
          <Form.Control
            type="text"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group className="mb-1">
          <Form.Label>Autor do livro</Form.Label>
          <Form.Control
            type="text"
            value={autor}
            onChange={(e) => setAutor(e.target.value)}
            required
          />
        </Form.Group>
       <div className="d-flex justify-content-center mt-3">
        <Button
          style={{ backgroundColor: "#110130", border: "secundary" }}
          type="submit"
        >
          Cadastrar
        </Button>
        </div>
      </Form>

      <ModalConfirmacao
        show={showModal}
        onHide={() => setShowModal(false)}
        mensagem="Livro cadastrado com sucesso!"
      />
    </Card>
  );
}

export default Formulario;
