import React from 'react';
import { Row, Col, Spinner, Alert, Container, Button } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import RecipeCard from './RecipeCard';

const RecipeList = ({ 
  recipes, 
  loading, 
  error, 
  onToggleFavorite,
  columns = 4,
  showEmptyState = true 
}) => {
  const columnSizes = {
    1: { xs: 12 },
    2: { xs: 12, md: 6 },
    3: { xs: 12, md: 6, lg: 4 },
    4: { xs: 12, md: 6, lg: 4, xl: 3 },
    6: { xs: 12, md: 6, lg: 4, xl: 2 },
  };

  const currentSize = columnSizes[columns] || columnSizes[4];

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="d-flex flex-column align-items-center"
        >
          <div className="loading-spinner mb-3"></div>
          <p className="text-muted">Finding delicious recipes...</p>
        </motion.div>
      </Container>
    );
  }

  if (error) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <Alert 
          variant="danger" 
          className="text-center border-0"
          style={{
            background: 'rgba(255, 59, 92, 0.1)',
            border: '1px solid rgba(255, 59, 92, 0.2)',
            borderRadius: '20px',
          }}
        >
          <i className="bi bi-exclamation-triangle fs-1 mb-3"></i>
          <h4 className="mb-2">Oops! Something went wrong</h4>
          <p className="mb-0 text-muted">{error}</p>
          <Button 
            variant="outline-danger" 
            className="mt-3"
            onClick={() => window.location.reload()}
          >
            Try Again
          </Button>
        </Alert>
      </motion.div>
    );
  }

  if (recipes.length === 0 && showEmptyState) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="empty-state text-center py-5"
      >
        <i className="bi bi-emoji-frown fs-1 text-muted mb-3"></i>
        <h4 className="mb-2">No recipes found</h4>
        <p className="text-muted">
          Try a different search term or browse our categories
        </p>
        <Button variant="outline-light" className="mt-3">
          Explore Categories
        </Button>
      </motion.div>
    );
  }

  return (
    <AnimatePresence>
      <Row className="g-4">
        {recipes.map((recipe, index) => (
          <Col 
            key={recipe.id} 
            {...currentSize}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <RecipeCard 
                recipe={recipe}
                onToggleFavorite={onToggleFavorite}
              />
            </motion.div>
          </Col>
        ))}
      </Row>
    </AnimatePresence>
  );
};

export default RecipeList;