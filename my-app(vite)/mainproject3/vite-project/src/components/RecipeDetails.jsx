import React, { useState } from 'react';
import { Container, Row, Col, Button, Badge, ListGroup, Tab, Tabs } from 'react-bootstrap';
import { motion } from 'framer-motion';

const RecipeDetails = ({ recipe }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeTab, setActiveTab] = useState('ingredients');
  const [checkedIngredients, setCheckedIngredients] = useState([]);

  if (!recipe) {
    return (
      <Container className="py-5 text-center">
        <p className="text-muted">Recipe not found</p>
      </Container>
    );
  }

  const toggleIngredient = (ingredientId) => {
    setCheckedIngredients(prev =>
      prev.includes(ingredientId)
        ? prev.filter(id => id !== ingredientId)
        : [...prev, ingredientId]
    );
  };

  const ingredients = recipe.ingredients || [
    { id: 1, name: 'Flour', amount: '2 cups', unit: 'cups' },
    { id: 2, name: 'Eggs', amount: '3', unit: 'large' },
    { id: 3, name: 'Sugar', amount: '1 cup', unit: 'cup' },
    { id: 4, name: 'Butter', amount: '1/2 cup', unit: 'cup' },
    { id: 5, name: 'Milk', amount: '1 cup', unit: 'cup' },
  ];

  const instructions = recipe.instructions || [
    'Preheat oven to 350°F (175°C).',
    'Mix dry ingredients in a bowl.',
    'Add wet ingredients and mix until smooth.',
    'Pour into prepared baking dish.',
    'Bake for 30-35 minutes until golden brown.',
    'Let cool before serving.',
  ];

  const nutrition = recipe.nutrition || {
    calories: 350,
    protein: '12g',
    carbs: '45g',
    fat: '15g',
    fiber: '3g',
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Container className="py-5">
        <Row className="mb-5">
          <Col lg={8}>
            <div className="position-relative mb-4">
              <motion.img
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5 }}
                src={recipe.image}
                alt={recipe.title}
                className="img-fluid rounded-4 w-100"
                style={{ 
                  height: '400px', 
                  objectFit: 'cover',
                  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
                }}
              />
              <div className="position-absolute top-0 end-0 p-3 d-flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="btn btn-dark rounded-circle p-3"
                  onClick={() => setIsFavorite(!isFavorite)}
                >
                  {isFavorite ? (
                    <i className="bi bi-heart-fill text-danger"></i>
                  ) : (
                    <i className="bi bi-heart text-white"></i>
                  )}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="btn btn-dark rounded-circle p-3"
                >
                  <i className="bi bi-bookmark text-white"></i>
                </motion.button>
              </div>
            </div>
          </Col>
          
          <Col lg={4}>
            <div className="sticky-top" style={{ top: '100px' }}>
              <motion.div
                initial={{ x: 50 }}
                animate={{ x: 0 }}
                className="p-4 rounded-4"
                style={{ 
                  background: 'var(--black-80)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
              >
                <h1 className="mb-3" style={{ color: 'var(--text-white)' }}>
                  {recipe.title}
                </h1>
                
                <div className="mb-4">
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <i className="bi bi-star-fill text-warning"></i>
                    <span className="text-white fw-bold">{recipe.rating || '4.8'}</span>
                    <span className="text-muted">({recipe.reviews || '128'} reviews)</span>
                  </div>
                  <p className="text-muted">{recipe.description}</p>
                </div>

                <div className="d-flex gap-3 mb-4 flex-wrap">
                  <div className="text-center">
                    <div className="p-3 rounded-3 mb-2" style={{ 
                      background: 'rgba(255, 59, 92, 0.1)',
                      width: '60px',
                      height: '60px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      <i className="bi bi-clock text-danger fs-4"></i>
                    </div>
                    <div>
                      <div className="text-white fw-bold">{recipe.time || '30 min'}</div>
                      <small className="text-muted">Prep + Cook</small>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className="p-3 rounded-3 mb-2" style={{ 
                      background: 'rgba(0, 201, 183, 0.1)',
                      width: '60px',
                      height: '60px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      <i className="bi bi-people text-teal fs-4"></i>
                    </div>
                    <div>
                      <div className="text-white fw-bold">{recipe.servings || '4'}</div>
                      <small className="text-muted">Servings</small>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className="p-3 rounded-3 mb-2" style={{ 
                      background: 'rgba(157, 78, 221, 0.1)',
                      width: '60px',
                      height: '60px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      <i className="bi bi-fire text-purple fs-4"></i>
                    </div>
                    <div>
                      <div className="text-white fw-bold">{recipe.calories || '350'}</div>
                      <small className="text-muted">Calories</small>
                    </div>
                  </div>
                </div>

                <div className="d-grid gap-2">
                  <Button 
                    variant="gradient" 
                    className="py-3 fw-bold"
                    onClick={() => console.log('Start cooking')}
                  >
                    <i className="bi bi-egg-fried me-2"></i>
                    Start Cooking
                  </Button>
                  <Button 
                    variant="outline-light" 
                    className="py-3"
                    onClick={() => console.log('Add to meal plan')}
                  >
                    <i className="bi bi-calendar-plus me-2"></i>
                    Add to Meal Plan
                  </Button>
                </div>
              </motion.div>
            </div>
          </Col>
        </Row>

        <Row>
          <Col lg={8}>
            <Tabs
              activeKey={activeTab}
              onSelect={(k) => setActiveTab(k)}
              className="mb-4 border-0"
              style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}
            >
              <Tab eventKey="ingredients" title="Ingredients" className="border-0">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-4 mb-4"
                  style={{ 
                    background: 'var(--black-80)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                  }}
                >
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <h4 className="mb-0">Ingredients</h4>
                    <small className="text-muted">
                      {checkedIngredients.length}/{ingredients.length} checked
                    </small>
                  </div>
                  <ListGroup variant="flush">
                    {ingredients.map((ingredient, index) => (
                      <ListGroup.Item
                        key={ingredient.id}
                        className="border-0 bg-transparent px-0 py-3"
                        style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}
                      >
                        <div className="form-check d-flex align-items-center gap-3">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            checked={checkedIngredients.includes(ingredient.id)}
                            onChange={() => toggleIngredient(ingredient.id)}
                            style={{
                              width: '20px',
                              height: '20px',
                              backgroundColor: 'transparent',
                              border: '2px solid var(--text-gray)',
                            }}
                          />
                          <div>
                            <div className="text-white">{ingredient.name}</div>
                            <small className="text-muted">
                              {ingredient.amount} {ingredient.unit}
                            </small>
                          </div>
                        </div>
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                </motion.div>
              </Tab>
              
              <Tab eventKey="instructions" title="Instructions">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-4 mb-4"
                  style={{ 
                    background: 'var(--black-80)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                  }}
                >
                  <h4 className="mb-4">Instructions</h4>
                  <div className="steps">
                    {instructions.map((step, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="d-flex gap-3 mb-4"
                      >
                        <div className="flex-shrink-0">
                          <div className="rounded-circle d-flex align-items-center justify-content-center"
                            style={{
                              width: '40px',
                              height: '40px',
                              background: 'var(--primary-gradient)',
                              color: 'white',
                              fontWeight: 'bold',
                            }}
                          >
                            {index + 1}
                          </div>
                        </div>
                        <div className="flex-grow-1">
                          <p className="mb-0 text-white">{step}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </Tab>
              
              <Tab eventKey="nutrition" title="Nutrition">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-4"
                  style={{ 
                    background: 'var(--black-80)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                  }}
                >
                  <h4 className="mb-4">Nutrition Facts</h4>
                  <div className="row g-4">
                    {Object.entries(nutrition).map(([key, value]) => (
                      <div key={key} className="col-6 col-md-4">
                        <div className="text-center p-3 rounded-3"
                          style={{ 
                            background: 'rgba(255, 255, 255, 0.05)',
                          }}
                        >
                          <div className="text-white fw-bold fs-4 mb-1">{value}</div>
                          <div className="text-muted text-uppercase" style={{ fontSize: '0.8rem' }}>
                            {key}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </Tab>
            </Tabs>
          </Col>
        </Row>
      </Container>
    </motion.div>
  );
};

export default RecipeDetails;