import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';

const Header = () => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="shadow">
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <img
            src="/logo.png"
            alt="Food Recipe Explorer"
            height="40"
            className="me-2"
          />
          <span className="fw-bold">Recipe Explorer</span>
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/home" >Home</Nav.Link>
            <Nav.Link as={NavLink} to="/planner">Meal Planner</Nav.Link>
            <Nav.Link as={NavLink} to="/favorites">Favorites</Nav.Link>
          </Nav>
          
          <div className="d-flex">
            <Button 
              as={Link} 
              to="/planner" 
              variant="outline-light" 
              className="me-2"
            >
              <i className="bi bi-calendar-week me-1"></i>
              Plan Meals
            </Button>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
