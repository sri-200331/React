import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Navbar, Nav, Container, Button, Badge } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FaHeart } from 'react-icons/fa';

const Header = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [favoritesCount, setFavoritesCount] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    setFavoritesCount(favorites.length);

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { path: '/', label: 'Home', icon: 'bi-house' },
    { path: '/planner', label: 'Meal Planner', icon: 'bi-calendar-week' },
    { path: '/favorites', label: 'Favorites', icon: 'bi-heart' },
  ];

  return (
    <Navbar 
      expand="lg" 
      fixed="top" 
      className={`py-3 ${scrolled ? 'navbar-scrolled' : ''}`}
      style={{
        background: scrolled ? 'rgba(10, 10, 10, 0.95)' : 'rgba(0, 0, 0, 0.8)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        transition: 'all 0.3s ease',
      }}
    >
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            <div className="logo-placeholder me-3" style={{
              width: '45px',
              height: '45px',
              background: 'var(--primary-gradient)',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 'bold',
              fontSize: '20px'
            }}>
              FV
            </div>
          </motion.div>
          <span className="brand-text fs-3 fw-bold gradient-text">
            FlavorVerse
          </span>
        </Navbar.Brand>

        <Navbar.Toggle 
          aria-controls="navbar-nav" 
          className="border-0"
          style={{ filter: 'brightness(0) invert(1)' }}
        />
        
        <Navbar.Collapse id="navbar-nav">
          <Nav className="mx-auto">
            {navItems.map((item, index) => (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Nav.Link
                  as={Link}
                  to={item.path}
                  className={`nav-link-custom mx-2 position-relative ${
                    location.pathname === item.path ? 'active' : ''
                  }`}
                  style={{
                    color: location.pathname === item.path ? 'white' : '#b0b0b0',
                    background: location.pathname === item.path ? 
                      'rgba(255, 59, 92, 0.15)' : 'transparent',
                    borderRadius: '25px',
                    padding: '8px 20px',
                    transition: 'all 0.3s ease',
                  }}
                >
                  <i className={`bi ${item.icon} me-2`}></i>
                  {item.label}
                  {item.label === 'Favorites' && favoritesCount > 0 && (
                    <Badge 
                      bg="danger" 
                      className="ms-2"
                      style={{ 
                        position: 'absolute',
                        top: '-5px',
                        right: '-5px',
                        fontSize: '0.6rem',
                        padding: '2px 6px',
                      }}
                    >
                      {favoritesCount}
                    </Badge>
                  )}
                  {location.pathname === item.path && (
                    <motion.div
                      layoutId="underline"
                      className="position-absolute"
                      style={{
                        bottom: '-2px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '20px',
                        height: '2px',
                        background: 'var(--primary-gradient)',
                        borderRadius: '2px',
                      }}
                    />
                  )}
                </Nav.Link>
              </motion.div>
            ))}
          </Nav>

          <div className="d-flex align-items-center gap-3">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="gradient"
                className="rounded-pill px-4"
                as={Link}
                to="/planner"
              >
                <i className="bi bi-plus-circle me-2"></i>
                Plan Meal
              </Button>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="position-relative"
            >
              <div
                className="user-avatar rounded-circle d-flex align-items-center justify-content-center"
                style={{
                  width: '45px',
                  height: '45px',
                  background: 'var(--primary-gradient)',
                  cursor: 'pointer',
                }}
                onClick={() => alert('User menu')}
              >
                <span className="text-white fw-bold">JS</span>
              </div>
            </motion.div>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;