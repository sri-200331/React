import React, { useState } from 'react';
import { Container } from 'react-bootstrap';
import Favorites from '../components/Favorites';

const FavoritesPage = () => {
  const [favorites, setFavorites] = useState([
    {
      id: 1,
      title: 'Creamy Garlic Pasta',
      image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?ixlib=rb-4.0.3',
      summary: 'A delicious creamy pasta with garlic and herbs...',
      readyInMinutes: 25,
      servings: 4
    },
    {
      id: 2,
      title: 'Vegetable Stir Fry',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3',
      summary: 'Healthy vegetable stir fry with tofu and sauce...',
      readyInMinutes: 20,
      servings: 2
    }
  ]);

  const handleRemoveFavorite = (recipeId) => {
    setFavorites(favorites.filter(recipe => recipe.id !== recipeId));
  };

  const handleClearAll = () => {
    setFavorites([]);
  };

  return (
    <Container className="py-4">
      <Favorites 
        favorites={favorites}
        onRemoveFavorite={handleRemoveFavorite}
        onClearAll={handleClearAll}
      />
    </Container>
  );
};

export default FavoritesPage;