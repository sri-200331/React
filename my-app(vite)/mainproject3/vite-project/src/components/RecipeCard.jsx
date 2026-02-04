import React, { useState } from 'react';
import { Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const RecipeCard = ({ recipe, onToggleFavorite, showActions = true }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorite(!isFavorite);
    if (onToggleFavorite) {
      onToggleFavorite(recipe.id);
    }
    
    // Save to localStorage
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    if (isFavorite) {
      const updated = favorites.filter(fav => fav.id !== recipe.id);
      localStorage.setItem('favorites', JSON.stringify(updated));
    } else {
      favorites.push(recipe);
      localStorage.setItem('favorites', JSON.stringify(favorites));
    }
  };

  const difficultyColors = {
    Easy: 'success',
    Medium: 'warning',
    Hard: 'danger',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Card
        className="recipe-card h-100 border-0 overflow-hidden"
        style={{
          background: 'var(--black-80)',
          borderRadius: '20px',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        <div className="position-relative" style={{ height: '200px', overflow: 'hidden' }}>
          <Card.Img
            variant="top"
            src={recipe.image}
            alt={recipe.title}
            className="recipe-image w-100 h-100"
            style={{
              objectFit: 'cover',
              transition: 'transform 0.5s ease',
              transform: isHovered ? 'scale(1.1)' : 'scale(1)',
            }}
          />
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="position-absolute btn btn-light rounded-circle p-2"
            style={{
              top: '15px',
              right: '15px',
              background: 'rgba(0, 0, 0, 0.7)',
              border: 'none',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onClick={handleFavoriteClick}
          >
            {isFavorite ? (
              <i className="bi bi-heart-fill text-danger"></i>
            ) : (
              <i className="bi bi-heart text-white"></i>
            )}
          </motion.button>
          
          <div className="position-absolute" style={{ top: '15px', left: '15px' }}>
            <Badge
              bg={difficultyColors[recipe.difficulty] || 'secondary'}
              className="me-2"
              style={{ fontSize: '0.7rem', padding: '5px 10px' }}
            >
              {recipe.difficulty || 'Easy'}
            </Badge>
            {recipe.isVegetarian && (
              <Badge bg="success" style={{ fontSize: '0.7rem', padding: '5px 10px' }}>
                Veg
              </Badge>
            )}
          </div>
        </div>

        <Card.Body className="p-4 d-flex flex-column">
          <Card.Title className="mb-3" style={{ color: 'var(--text-white)', fontSize: '1.2rem' }}>
            {recipe.title}
          </Card.Title>

          <div className="d-flex gap-3 mb-3 flex-wrap">
            <div className="d-flex align-items-center gap-1">
              <i className="bi bi-clock text-muted"></i>
              <small className="text-muted">{recipe.time || '30 min'}</small>
            </div>
            <div className="d-flex align-items-center gap-1">
              <i className="bi bi-people text-muted"></i>
              <small className="text-muted">{recipe.servings || '4'} servings</small>
            </div>
            <div className="d-flex align-items-center gap-1">
              <i className="bi bi-fire text-muted"></i>
              <small className="text-muted">{recipe.calories || '350'} cal</small>
            </div>
          </div>

          <Card.Text
            className="flex-grow-1 mb-4"
            style={{
              color: 'var(--text-gray)',
              fontSize: '0.9rem',
              lineHeight: '1.5',
            }}
          >
            {recipe.description || 'A delicious recipe that will delight your taste buds...'}
          </Card.Text>

          <div className="mb-4">
            <div className="d-flex flex-wrap gap-1">
              {recipe.tags?.slice(0, 3).map((tag, index) => (
                <Badge
                  key={index}
                  bg="dark"
                  className="me-1 mb-1"
                  style={{ 
                    fontSize: '0.7rem',
                    padding: '4px 8px',
                    borderRadius: '10px',
                  }}
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {showActions && (
            <div className="d-flex gap-2 mt-auto">
              <Button
                as={Link}
                to={`/recipe/${recipe.id}`}
                variant="primary"
                className="btn-gradient flex-grow-1 py-2"
                style={{ borderRadius: '10px' }}
              >
                View Recipe
              </Button>
              <Button
                variant="outline-light"
                className="rounded-circle p-0"
                style={{ width: '40px', height: '40px' }}
                onClick={() => console.log('Add to planner:', recipe.id)}
              >
                <i className="bi bi-plus"></i>
              </Button>
            </div>
          )}
        </Card.Body>
      </Card>
    </motion.div>
  );
};

export default RecipeCard;