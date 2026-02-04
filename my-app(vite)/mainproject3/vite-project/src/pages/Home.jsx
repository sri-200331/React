import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import SearchBar from '../components/SearchBar';
import VoiceSearch from '../components/VoiceSearch';
import Filters from '../components/Filters';
import RecipeList from '../components/RecipeList';

const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({});
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    loadFeaturedRecipes();
  }, []);

  const loadFeaturedRecipes = async () => {
    setLoading(true);
    try {
      // Mock data
      const mockRecipes = Array.from({ length: 12 }, (_, i) => ({
        id: i + 1,
        title: `Delicious Recipe ${i + 1}`,
        image: `https://images.unsplash.com/photo-${1565958011703 + i}?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80`,
        description: 'A delicious recipe that will delight your taste buds with amazing flavors.',
        time: Math.floor(Math.random() * 60) + 10,
        servings: Math.floor(Math.random() * 6) + 2,
        calories: Math.floor(Math.random() * 500) + 200,
        difficulty: ['Easy', 'Medium', 'Hard'][Math.floor(Math.random() * 3)],
        tags: ['Vegetarian', 'Quick', 'Healthy'].slice(0, Math.floor(Math.random() * 3) + 1),
        rating: (Math.random() * 2 + 3).toFixed(1),
      }));
      setRecipes(mockRecipes);
    } catch (err) {
      setError('Failed to load recipes. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    console.log('Searching for:', query);
  };

  const handleVoiceResult = (transcript) => {
    setSearchQuery(transcript);
    handleSearch(transcript);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    console.log('Filters updated:', newFilters);
  };

  const categories = [
    { icon: '🔥', label: 'Trending', color: 'danger' },
    { icon: '🥗', label: 'Vegetarian', color: 'success' },
    { icon: '⚡', label: 'Quick Meals', color: 'warning' },
    { icon: '⭐', label: 'Chef Picks', color: 'primary' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <section className="hero-section position-relative overflow-hidden">
        <Container>
          <Row className="align-items-center min-vh-100 py-5">
            <Col lg={6} className="mb-5 mb-lg-0">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="display-4 fw-bold mb-4">
                  Discover <span className="gradient-text">Culinary Magic</span>
                </h1>
                <p className="lead text-muted mb-5">
                  Explore thousands of delicious recipes from around the world. 
                  AI-powered recommendations, meal planning, and cooking guidance at your fingertips.
                </p>
                
                <SearchBar 
                  onSearch={handleSearch}
                  placeholder="What would you like to cook today?"
                  className="mb-4"
                />
                
                <div className="d-flex gap-3 flex-wrap mb-4">
                  <VoiceSearch onVoiceResult={handleVoiceResult} />
                  <Button 
                    variant="outline-glow"
                    onClick={() => setShowFilters(!showFilters)}
                  >
                    <i className="bi bi-funnel me-2"></i>
                    Advanced Filters
                  </Button>
                </div>
                
                <div className="d-flex gap-3 flex-wrap">
                  {categories.map((category, index) => (
                    <motion.div
                      key={category.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Button
                        variant="dark"
                        className="rounded-pill px-4 py-2 d-flex align-items-center gap-2"
                        style={{ 
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                          background: 'rgba(255, 255, 255, 0.05)',
                        }}
                      >
                        <span>{category.icon}</span>
                        {category.label}
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </Col>
            
            <Col lg={6}>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="position-relative"
              >
                <div className="position-relative">
                  <img
                    src="https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                    alt="Featured Recipe"
                    className="img-fluid rounded-4 shadow-lg"
                    style={{ 
                      boxShadow: '0 40px 80px rgba(0, 0, 0, 0.5)',
                    }}
                  />
                  <div className="position-absolute top-0 start-0 m-4">
                    <span className="badge bg-gradient px-3 py-2">
                      ⭐ Chef's Pick
                    </span>
                  </div>
                </div>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      <AnimatePresence>
        {showFilters && (
          <motion.section
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <Container className="py-5">
              <Filters onFilterChange={handleFilterChange} />
            </Container>
          </motion.section>
        )}
      </AnimatePresence>

      <section className="py-5">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="d-flex justify-content-between align-items-center mb-5">
              <div>
                <h2 className="display-6 fw-bold mb-2">Featured Recipes</h2>
                <p className="text-muted">Handpicked recipes just for you</p>
              </div>
              <Button variant="outline-light">
                View All Recipes <i className="bi bi-arrow-right ms-2"></i>
              </Button>
            </div>
            
            <RecipeList 
              recipes={recipes}
              loading={loading}
              error={error}
              columns={4}
            />
          </motion.div>
        </Container>
      </section>

      <section className="py-5" style={{ background: 'var(--black-90)' }}>
        <Container>
          <Row className="g-4">
            <Col md={3} className="text-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="p-4 rounded-4"
                style={{ 
                  background: 'var(--black-80)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
              >
                <h2 className="display-4 fw-bold gradient-text mb-2">1,000+</h2>
                <p className="text-muted mb-0">Recipes</p>
              </motion.div>
            </Col>
            <Col md={3} className="text-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="p-4 rounded-4"
                style={{ 
                  background: 'var(--black-80)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
              >
                <h2 className="display-4 fw-bold gradient-text mb-2">50K+</h2>
                <p className="text-muted mb-0">Happy Cooks</p>
              </motion.div>
            </Col>
            <Col md={3} className="text-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="p-4 rounded-4"
                style={{ 
                  background: 'var(--black-80)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
              >
                <h2 className="display-4 fw-bold gradient-text mb-2">4.8</h2>
                <p className="text-muted mb-0">Average Rating</p>
              </motion.div>
            </Col>
            <Col md={3} className="text-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="p-4 rounded-4"
                style={{ 
                  background: 'var(--black-80)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
              >
                <h2 className="display-4 fw-bold gradient-text mb-2">10K+</h2>
                <p className="text-muted mb-0">Recipes Saved</p>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>
    </motion.div>
  );
};

export default Home;