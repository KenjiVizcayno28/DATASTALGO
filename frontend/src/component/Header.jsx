import React from 'react'
import { Navbar, Nav, NavDropdown, Container } from 'react-bootstrap';
function Header() {
  return (
    <Navbar expand="lg" bg='primary' variant="dark" collapseOnSelect >
      <Container>
        <Navbar.Brand href="#home">Buy Me Products, Cuh</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="/faq"><i className='fa fa-user'></i> FAQ</Nav.Link>
            <Nav.Link href="/cart"><i className='fa fa-shopping-cart'></i> Cart</Nav.Link>
            <Nav.Link href="/user"><i className='fa fa-user'></i> User</Nav.Link>
            <NavDropdown title="Dropdown" id="basic-nav-dropdown">
              <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.2">
                Another action
              </NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action/3.4">
                Separated link
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Header