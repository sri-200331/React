import React, { useState, useEffect } from 'react';
import { Container, Button, Row, Col, Badge, Alert, Form } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import RecipeCard from './RecipeCard';

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [selectedFavorites, setSelectedFavorites] = useState([]);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = () => {
    const savedFavorites = JSON.parse(localStorage.getItem('favorites')) || [];
    setFavorites(savedFavorites);
  };

  const handleToggleFavorite = (recipeId) => {
    const updatedFavorites = favorites.filter(recipe => recipe.id !== recipeId);
    setFavorites(updatedFavorites);
    localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
  };

  const handleSelectFavorite = (recipeId) => {
    setSelectedFavorites(prev =>
      prev.includes(recipeId)
        ? prev.filter(id => id !== recipeId)
        : [...prev, recipeId]
    );
  };

  const handleDeleteSelected = () => {
    const updatedFavorites = favorites.filter(
      recipe => !selectedFavorites.includes(recipe.id)
    );
    setFavorites(updatedFavorites);
    setSelectedFavorites([]);
    localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
    setShowDeleteConfirm(false);
  };

  const clearAllFavorites = () => {
    setFavorites([]);
    setSelectedFavorites([]);
    localStorage.removeItem('favorites');
  };

  if (favorites.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-5"
      >
        <i className="bi bi-heart fs-1 text-muted mb-3"></i>
        <h4 className="mb-3">No favorites yet</h4>
        <p className="text-muted mb-4">
          Start exploring recipes and click the heart icon to save your favorites!
        </p>
        <Button
          variant="gradient"
          className="px-4"
          onClick={() => window.location.href = '/'}
        >
          <i className="bi bi-heart me-2"></i>
          Browse Recipes
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="favorites-container"
    >
      <Container>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="display-6 fw-bold mb-2">My Favorites</h2>
            <p className="text-muted">
              {favorites.length} saved recipes
              {selectedFavorites.length > 0 && (
                <span className="ms-2">
                  • <span className="text-primary">{selectedFavorites.length}</span> selected
                </span>
              )}
            </p>
          </div>
          
          <div className="d-flex gap-2">
            {selectedFavorites.length > 0 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
              >
                <Button
                  variant="outline-danger"
                  className="d-flex align-items-center gap-2"
                  onClick={() => setShowDeleteConfirm(true)}
                >
                  <i className="bi bi-trash"></i>
                  Delete Selected ({selectedFavorites.length})
                </Button>
              </motion.div>
            )}
            <Button
              variant="outline-light"
              onClick={clearAllFavorites}
            >
              Clear All
            </Button>
          </div>
        </div>

        <AnimatePresence>
          {showDeleteConfirm && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
              style={{ 
                background: 'rgba(0, 0, 0, 0.8)', 
                zIndex: 9999,
                backdropFilter: 'blur(10px)',
              }}
            >
              <motion.div
                initial={{ scale: 0.8, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                className="p-4 rounded-4"
                style={{ 
                  background: 'var(--black-80)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  maxWidth: '400px',
                  width: '90%',
                }}
              >
                <h5 className="mb-3">Delete Selected Favorites?</h5>
                <p className="text-muted mb-4">
                  Are you sure you want to delete {selectedFavorites.length} selected recipes? 
                  This action cannot be undone.
                </p>
                <div className="d-flex gap-2 justify-content-end">
                  <Button
                    variant="outline-light"
                    onClick={() => setShowDeleteConfirm(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="danger"
                    onClick={handleDeleteSelected}
                    className="d-flex align-items-center gap-2"
                  >
                    <i className="bi bi-trash"></i>
                    Delete
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <Row className="g-4">
          {favorites.map((recipe, index) => (
            <Col key={recipe.id} xs={12} md={6} lg={4} xl={3}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="position-relative">
                  <RecipeCard
                    recipe={recipe}
                    onToggleFavorite={handleToggleFavorite}
                    showActions={false}
                  />
                  <div className="position-absolute top-0 start-0 m-3">
                    <Form.Check
                      type="checkbox"
                      checked={selectedFavorites.includes(recipe.id)}
                      onChange={() => handleSelectFavorite(recipe.id)}
                      className="form-check-lg"
                    />
                  </div>
                </div>
              </motion.div>
            </Col>
          ))}
        </Row>

        <AnimatePresence>
          {selectedFavorites.length > 0 && (
            <motion.div
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              className="position-fixed bottom-0 start-0 w-100 py-3"
              style={{ 
                background: 'var(--black-80)',
                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(20px)',
                zIndex: 1000,
              }}
            >
              <Container>
                <div className="d-flex justify-content-between align-items-center">
                  <div className="d-flex align-items-center gap-3">
                    <Badge bg="primary" className="fs-6 px-3 py-2">
                      {selectedFavorites.length} selected
                    </Badge>
                    <Button
                      variant="link"
                      className="text-muted p-0"
                      onClick={() => setSelectedFavorites([])}
                    >
                      Clear selection
                    </Button>
                  </div>
                  <div className="d-flex gap-2">
                    <Button
                      variant="outline-light"
                      onClick={() => console.log('Add selected to meal plan')}
                    >
                      <i className="bi bi-calendar-plus me-2"></i>
                      Add to Meal Plan
                    </Button>
                    <Button
                      variant="danger"
                      onClick={() => setShowDeleteConfirm(true)}
                      className="d-flex align-items-center gap-2"
                    >
                      <i className="bi bi-trash"></i>
                      Delete Selected
                    </Button>
                  </div>
                </div>
              </Container>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </motion.div>
  );
};

export default Favorites;