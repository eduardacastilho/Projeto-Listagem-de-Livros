import Header from "./components/Header";
import Formulario from "./components/Formulario";
import Listagem from "./pages/Listagem";
import { Routes, Route } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";

function App() {
  return (
    <>
      <Header />

      <Container className="mt-4">
        <Routes>
          {/* PÁGINA INICIAL */}
          <Route
            path="/"
            element={
              <Row className="justify-content-center">
                <Col md={6}>
                  <h1 className="text-center mb-4">
                    Bem-vindo(a) ao cadastro de livros!
                  </h1>
                  <Formulario />
                </Col>
              </Row>
            }
          />

          {/* LISTAGEM */}
          <Route path="/listagem" element={<Listagem />} />
        </Routes>
      </Container>
    </>
  );
}

export default App;

