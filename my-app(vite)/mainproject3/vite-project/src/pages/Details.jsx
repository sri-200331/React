import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Button } from 'react-bootstrap';
import { motion } from 'framer-motion';
import RecipeDetails from '../components/RecipeDetails';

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
      const mockRecipe = {
        id: parseInt(id),
        title: 'Creamy Garlic Pasta Primavera',
        image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        description: 'A delicious and creamy pasta dish made with fresh vegetables, garlic, and herbs. Perfect for a quick weeknight dinner or special occasion.',
        time: 25,
        servings: 4,
        calories: 420,
        difficulty: 'Medium',
        rating: 4.8,
        reviews: 128,
        ingredients: [
          { id: 1, name: 'Pasta', amount: '200', unit: 'g' },
          { id: 2, name: 'Heavy Cream', amount: '1', unit: 'cup' },
          { id: 3, name: 'Garlic', amount: '4', unit: 'cloves' },
          { id: 4, name: 'Parmesan Cheese', amount: '1/2', unit: 'cup' },
          { id: 5, name: 'Fresh Vegetables', amount: '2', unit: 'cups' },
          { id: 6, name: 'Olive Oil', amount: '2', unit: 'tbsp' },
          { id: 7, name: 'Salt', amount: 'to taste', unit: '' },
          { id: 8, name: 'Black Pepper', amount: 'to taste', unit: '' },
        ],
        instructions: [
          'Cook pasta according to package instructions until al dente.',
          'In a large pan, heat olive oil over medium heat.',
          'Add minced garlic and sauté until fragrant (about 30 seconds).',
          'Add fresh vegetables and cook until tender-crisp.',
          'Pour in heavy cream and bring to a gentle simmer.',
          'Stir in grated parmesan cheese until melted and sauce thickens.',
          'Season with salt and pepper to taste.',
          'Combine sauce with drained pasta and serve immediately.',
        ],
        nutrition: {
          calories: 420,
          protein: '15g',
          carbs: '45g',
          fat: '22g',
          fiber: '4g',
        },
        tags: ['Vegetarian', 'Italian', 'Comfort Food'],
      };
      setRecipe(mockRecipe);
    } catch (err) {
      setError('Failed to load recipe details. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <div className="loading-spinner"></div>
        <p className="text-muted mt-3">Loading recipe details...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-5">
        <div className="text-center">
          <h4 className="mb-3">Recipe Not Found</h4>
          <p className="text-muted mb-4">{error}</p>
          <Button variant="gradient" onClick={() => navigate('/')}>
            Back to Home
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Container className="py-4">
        <Button
          variant="link"
          className="text-decoration-none d-flex align-items-center gap-2 mb-4"
          onClick={() => navigate(-1)}
          style={{ color: 'var(--text-white)' }}
        >
          <i className="bi bi-arrow-left"></i>
          Back to Recipes
        </Button>
        
        <RecipeDetails recipe={recipe} />
        
        <section className="mt-5">
          <h4 className="mb-4">Similar Recipes</h4>
          <div className="row g-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="col-md-3">
                <div 
                  className="card border-0 rounded-4"
                  style={{ 
                    background: 'var(--black-80)',
                    cursor: 'pointer',
                  }}
                  onClick={() => navigate(`/recipe/${i}`)}
                >
                  <img
                    src={`https://images.unsplash.com/photo-${1565958011703 + i}?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80`}
                    alt="Similar recipe"
                    className="card-img-top rounded-top-4"
                    style={{ height: '150px', objectFit: 'cover' }}
                  />
                  <div className="card-body">
                    <h6 className="card-title mb-2">Similar Recipe {i}</h6>
                    <small className="text-muted">25 min • 4 servings</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Container>
    </motion.div>
  );
};

export default Details;