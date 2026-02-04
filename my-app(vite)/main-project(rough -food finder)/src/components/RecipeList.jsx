import React from 'react';
import { Row, Col, Spinner, Alert } from 'react-bootstrap';
import RecipeCard from './RecipeCard';

const RecipeList = ({ recipes, loading, error, onToggleFavorite }) => {
  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" role="status" className="loading-spinner">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
        <p className="mt-3">Finding delicious recipes...</p>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="danger" className="text-center">
        <i className="bi bi-exclamation-triangle-fill fs-1 d-block mb-2"></i>
        <h4>Oops! Something went wrong</h4>
        <p>{error}</p>
      </Alert>
    );
  }

  if (recipes.length === 0) {
    return (
      <div className="text-center py-5">
        <i className="bi bi-emoji-frown fs-1 text-muted d-block mb-3"></i>
        <h4>No recipes found</h4>
        <p className="text-muted">Try a different search term or browse our categories</p>
      </div>
    );
  }

  return (
    <Row xs={1} md={2} lg={3} xl={4} className="g-4">
      {recipes.map((recipe) => (
        <Col key={recipe.id}>
          <RecipeCard 
            recipe={recipe} 
            onToggleFavorite={onToggleFavorite}
          />
        </Col>
      ))}
    </Row>
  );
};

export default RecipeList;