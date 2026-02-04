import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Button, Spinner, Alert } from 'react-bootstrap';
import RecipeDetails from '../components/RecipeDetails';
// import { fetchRecipeDetails } from '../utils/api';

const Details = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadRecipeDetails();
  }, [id]);

  const loadRecipeDetails = async () => {
    setLoading(true);
    try {
      // Mock data for demonstration
      const mockRecipe = {
        id: parseInt(id),
        title: 'Creamy Garlic Pasta',
        image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?ixlib=rb-4.0.3',
        summary: '<p>A delicious and creamy pasta dish made with fresh garlic, herbs, and parmesan cheese. Perfect for a quick weeknight dinner or special occasion.</p>',
        readyInMinutes: 25,
        servings: 4,
        calories: 450,
        extendedIngredients: [
          { original: '200g pasta' },
          { original: '4 cloves garlic, minced' },
          { original: '1 cup heavy cream' },
          { original: '1/2 cup grated parmesan' },
          { original: '2 tbsp butter' },
          { original: 'Salt and pepper to taste' },
        ],
        analyzedInstructions: [{
          steps: [
            { number: 1, step: 'Cook pasta according to package instructions.' },
            { number: 2, step: 'In a pan, melt butter and sauté garlic until fragrant.' },
            { number: 3, step: 'Add cream and bring to a simmer.' },
            { number: 4, step: 'Stir in parmesan until melted and sauce thickens.' },
            { number: 5, step: 'Combine sauce with drained pasta and serve.' },
          ]
        }]
      };
      setRecipe(mockRecipe);
    } catch (err) {
      setError('Failed to load recipe details');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" role="status" className="loading-spinner">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-5">
        <Alert variant="danger" className="text-center">
          {error}
          <div className="mt-3">
            <Button variant="primary" onClick={() => navigate('/')}>
              Back to Home
            </Button>
          </div>
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <Button 
        variant="outline-secondary" 
        className="mb-4"
        onClick={() => navigate(-1)}
      >
        <i className="bi bi-arrow-left me-1"></i>
        Back
      </Button>
      
      <RecipeDetails recipe={recipe} />
    </Container>
  );
};

export default Details;