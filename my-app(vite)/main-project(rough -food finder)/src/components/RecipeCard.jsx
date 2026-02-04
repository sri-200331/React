import React from 'react';
import { Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const RecipeCard = ({ recipe, onToggleFavorite }) => {
  const isFavorite = false; // This would come from props/context

  return (
    <Card className="recipe-card h-100">
      <Card.Img 
        variant="top" 
        src={recipe.image || 'https://via.placeholder.com/300x200?text=Recipe+Image'} 
        className="recipe-image"
      />
      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Card.Title className="h6 mb-0">{recipe.title}</Card.Title>
          <Button
            variant="link"
            onClick={() => onToggleFavorite(recipe.id)}
            className="p-0"
          >
            <i className={`bi ${isFavorite ? 'bi-heart-fill text-danger' : 'bi-heart'} fs-5`}></i>
          </Button>
        </div>
        
        <div className="mb-2">
          <Badge bg="secondary" className="me-1">
            <i className="bi bi-clock me-1"></i>
            {recipe.readyInMinutes || '30'}min
          </Badge>
          <Badge bg="success" className="me-1">
            <i className="bi bi-people me-1"></i>
            {recipe.servings || '4'}
          </Badge>
        </div>
        
        <Card.Text className="text-muted small flex-grow-1">
          {recipe.summary?.substring(0, 100) || 'Delicious recipe waiting for you...'}...
        </Card.Text>
        
        <Button
          as={Link}
          to={`/recipe/${recipe.id}`}
          variant="primary-custom"
          className="mt-auto"
        >
          View Recipe
        </Button>
      </Card.Body>
    </Card>
  );
};

export default RecipeCard;