import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import SearchBar from '../components/SearchBar';
import VoiceSearch from '../components/VoiceSearch';
import Filters from '../components/Filters';
import RecipeList from '../components/RecipeList';
import { fetchRecipes } from '../utils/api';

const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('pasta');
  const [filters, setFilters] = useState({});

  useEffect(() => {
    loadRecipes();
  }, [searchQuery, filters]);

  const loadRecipes = async () => {
    setLoading(true);
    setError('');
    try {
      // In a real app, you would use the actual API call
      // const data = await fetchRecipes(searchQuery, filters);
      
      // Mock data for demonstration
      const mockRecipes = [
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
        },
        // Add more mock recipes...
      ];
      setRecipes(mockRecipes);
    } catch (err) {
      setError('Failed to load recipes. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleVoiceResult = (transcript) => {
    setSearchQuery(transcript);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleToggleFavorite = (recipeId) => {
    console.log('Toggle favorite:', recipeId);
    // Implement favorite logic
  };

  return (
    <Container fluid className="py-4">
      <Row className="mb-4">
        <Col lg={8} className="mx-auto text-center">
          <h1 className="display-5 fw-bold mb-3">
            Discover Delicious Recipes
          </h1>
          <p className="lead text-muted mb-4">
            Find your next favorite meal from thousands of recipes
          </p>
          
          <SearchBar onSearch={handleSearch} />
          
          <div className="d-flex justify-content-center gap-3 mb-4">
            <VoiceSearch onVoiceResult={handleVoiceResult} />
            <Button variant="outline-secondary">
              <i className="bi bi-lightning-charge me-1"></i>
              Quick Ideas
            </Button>
          </div>
        </Col>
      </Row>
      
      <Row>
        <Col lg={3} className="d-none d-lg-block">
          <Filters onFilterChange={handleFilterChange} />
        </Col>
        
        <Col lg={9}>
          <RecipeList 
            recipes={recipes}
            loading={loading}
            error={error}
            onToggleFavorite={handleToggleFavorite}
          />
        </Col>
      </Row>
    </Container>
  );
};

export default Home;