import React from 'react';
import { Button, Alert, Row, Col } from 'react-bootstrap';
import RecipeCard from './RecipeCard';

const Favorites = ({ favorites, onRemoveFavorite, onClearAll }) => {
  if (favorites.length === 0) {
    return (
      <div className="text-center py-5">
        <i className="bi bi-heart fs-1 text-muted d-block mb-3"></i>
        <h4>No favorites yet</h4>
        <p className="text-muted">
          Start exploring recipes and click the heart icon to save your favorites!
        </p>
        <Button variant="primary-custom" href="/">
          <i className="bi bi-search me-1"></i>
          Browse Recipes
        </Button>
      </div>
    );
  }

  return (
    <div className="favorites-section">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>
          <i className="bi bi-heart-fill text-danger me-2"></i>
          My Favorite Recipes
          <Badge bg="danger" className="ms-2">{favorites.length}</Badge>
        </h2>
        <Button variant="outline-danger" onClick={onClearAll}>
          <i className="bi bi-trash me-1"></i>
          Clear All
        </Button>
      </div>

      <Row xs={1} md={2} lg={3} xl={4} className="g-4">
        {favorites.map((recipe) => (
          <Col key={recipe.id}>
            <RecipeCard 
              recipe={recipe} 
              onToggleFavorite={() => onRemoveFavorite(recipe.id)}
            />
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default Favorites;