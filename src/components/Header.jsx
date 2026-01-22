import {Navbar, Nav, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import  logo  from "../assets/logo.jpg";


function Header() {
    return (   
     <Navbar
  style={{ backgroundColor: "#110130" }}
  variant="white"
  className="mb-6"
>


      <Container>
   <Navbar.Brand className="d-flex align-items-center" style={{ color: 'white' }}>
  <img
    src={logo}
    alt="Logo"
    height="40"
    className="me-2"
  />
  Cadastro de Livros
</Navbar.Brand>


       

        <Nav>
          <Link to="/" style={{ color: 'white', marginRight: '40px' }}>
            Página Inicial
          </Link>

          <Link to="/listagem" style={{ color: 'white'}}>
            Listagem de Livros
          </Link>
        </Nav>
      </Container>
    </Navbar>
    );
}   

export default Header;