import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
//import './Footer.css'; // Assuming you have a CSS file for styling
function Footer() {
  return (
    <footer>
      <Container>
        <Row>
          <Col className='text-center py-3'> Copyright &copy; Workshop Ecommerce</Col> 
        </Row>
      </Container>
    </footer>
  )
}

export default Footer