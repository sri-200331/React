import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button, Card, Form, Badge, Modal } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';

const MealPlanner = () => {
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [mealPlan, setMealPlan] = useState({});
  const [showRecipeModal, setShowRecipeModal] = useState(false);
  const [selectedDay, setSelectedDay] = useState('');
  const [selectedMeal, setSelectedMeal] = useState('');

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const mealTypes = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];

  const sampleRecipes = [
    { id: 1, title: 'Avocado Toast', time: '15', type: 'breakfast' },
    { id: 2, title: 'Greek Yogurt Bowl', time: '10', type: 'breakfast' },
    { id: 3, title: 'Chicken Salad', time: '20', type: 'lunch' },
    { id: 4, title: 'Veggie Wrap', time: '15', type: 'lunch' },
    { id: 5, title: 'Pasta Carbonara', time: '30', type: 'dinner' },
    { id: 6, title: 'Salmon & Veggies', time: '25', type: 'dinner' },
    { id: 7, title: 'Fruit Smoothie', time: '5', type: 'snack' },
    { id: 8, title: 'Energy Balls', time: '10', type: 'snack' },
  ];

  useEffect(() => {
    loadMealPlan();
  }, []);

  const loadMealPlan = () => {
    const savedPlan = JSON.parse(localStorage.getItem('mealPlan')) || {};
    setMealPlan(savedPlan);
  };

  const saveMealPlan = () => {
    localStorage.setItem('mealPlan', JSON.stringify(mealPlan));
    alert('Meal plan saved successfully!');
  };

  const addMeal = (day, mealType, recipe) => {
    const newMealPlan = {
      ...mealPlan,
      [day]: {
        ...mealPlan[day],
        [mealType]: recipe,
      },
    };
    setMealPlan(newMealPlan);
    localStorage.setItem('mealPlan', JSON.stringify(newMealPlan));
  };

  const removeMeal = (day, mealType) => {
    const newMealPlan = { ...mealPlan };
    if (newMealPlan[day]) {
      delete newMealPlan[day][mealType];
      if (Object.keys(newMealPlan[day]).length === 0) {
        delete newMealPlan[day];
      }
    }
    setMealPlan(newMealPlan);
    localStorage.setItem('mealPlan', JSON.stringify(newMealPlan));
  };

  const getWeekDates = () => {
    const startOfWeek = new Date(currentWeek);
    startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay() + 1);
    
    return days.map((day, index) => {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + index);
      return {
        day,
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      };
    });
  };

  const weekDates = getWeekDates();

  const generateShoppingList = () => {
    const modalContent = (
      <Modal show={true} onHide={() => {}} size="lg" className="modal-dark">
        <Modal.Header closeButton>
          <Modal.Title>Shopping List</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="mb-3">
            <h6>This Week's Ingredients (12 items)</h6>
            {['Avocado', 'Bread', 'Eggs', 'Chicken', 'Salmon', 'Pasta', 'Vegetables', 'Fruits', 'Yogurt', 'Cheese', 'Olive Oil', 'Spices'].map(item => (
              <div key={item} className="d-flex align-items-center gap-2 p-2 border-bottom">
                <Form.Check type="checkbox" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => {}}>
            Close
          </Button>
          <Button variant="primary" onClick={() => window.print()}>
            <i className="bi bi-printer me-2"></i>
            Print List
          </Button>
        </Modal.Footer>
      </Modal>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="meal-planner-container"
    >
      <Container>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="display-6 fw-bold mb-2">Weekly Meal Planner</h2>
            <p className="text-muted">
              Plan your meals for the week of {weekDates[0].date} - {weekDates[6].date}
            </p>
          </div>
          
          <div className="d-flex gap-2">
            <Button
              variant="outline-light"
              onClick={() => setCurrentWeek(new Date(currentWeek.setDate(currentWeek.getDate() - 7)))}
            >
              Previous Week
            </Button>
            <Button
              variant="outline-light"
              onClick={() => setCurrentWeek(new Date())}
            >
              This Week
            </Button>
            <Button
              variant="outline-light"
              onClick={() => setCurrentWeek(new Date(currentWeek.setDate(currentWeek.getDate() + 7)))}
            >
              Next Week
            </Button>
          </div>
        </div>

        <Card className="mb-4 border-0" style={{ background: 'var(--black-80)' }}>
          <Card.Body className="p-3">
            <div className="d-flex justify-content-between align-items-center">
              <div className="d-flex align-items-center gap-3">
                <div className="d-flex align-items-center gap-2">
                  <i className="bi bi-calendar text-primary fs-4"></i>
                  <span className="fw-bold">{currentWeek.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                </div>
                <Badge bg="dark" className="px-3 py-2">
                  {Object.keys(mealPlan).length} days planned
                </Badge>
              </div>
              
              <div className="d-flex gap-2">
                <Button
                  variant="outline-glow"
                  className="d-flex align-items-center gap-2"
                  onClick={generateShoppingList}
                >
                  <i className="bi bi-cart"></i>
                  Shopping List
                </Button>
                <Button
                  variant="outline-light"
                  className="d-flex align-items-center gap-2"
                  onClick={() => window.print()}
                >
                  <i className="bi bi-printer"></i>
                  Print Plan
                </Button>
                <Button
                  variant="gradient"
                  className="d-flex align-items-center gap-2"
                  onClick={saveMealPlan}
                >
                  <i className="bi bi-save"></i>
                  Save Plan
                </Button>
              </div>
            </div>
          </Card.Body>
        </Card>

        <Row className="g-3">
          {weekDates.map(({ day, date }) => (
            <Col xs={12} key={day}>
              <Card className="border-0" style={{ background: 'var(--black-80)' }}>
                <Card.Header className="border-0" style={{ background: 'var(--black-70)' }}>
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h5 className="mb-0">{day}</h5>
                      <small className="text-muted">{date}</small>
                    </div>
                    <div className="d-flex gap-2">
                      <Button
                        variant="link"
                        size="sm"
                        className="text-muted p-0"
                        onClick={() => {
                          const newMealPlan = { ...mealPlan };
                          delete newMealPlan[day];
                          setMealPlan(newMealPlan);
                        }}
                      >
                        Clear Day
                      </Button>
                    </div>
                  </div>
                </Card.Header>
                <Card.Body>
                  <Row className="g-3">
                    {mealTypes.map((mealType) => {
                      const meal = mealPlan[day]?.[mealType];
                      
                      return (
                        <Col md={3} key={mealType}>
                          <Card 
                            className="border-0 h-100" 
                            style={{ 
                              background: meal ? 'var(--black-70)' : 'transparent',
                              border: '2px dashed',
                              borderColor: meal ? 'transparent' : 'rgba(255, 255, 255, 0.1)',
                              cursor: 'pointer',
                              transition: 'all 0.3s ease',
                            }}
                            onClick={() => {
                              setSelectedDay(day);
                              setSelectedMeal(mealType);
                              setShowRecipeModal(true);
                            }}
                          >
                            <Card.Body className="d-flex flex-column align-items-center justify-content-center p-3">
                              {meal ? (
                                <>
                                  <div className="w-100 mb-2">
                                    <div className="d-flex justify-content-between align-items-start">
                                      <h6 className="mb-1">{meal.title}</h6>
                                      <Button
                                        variant="link"
                                        className="p-0 text-danger"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          removeMeal(day, mealType);
                                        }}
                                      >
                                        <i className="bi bi-trash"></i>
                                      </Button>
                                    </div>
                                    <small className="text-muted d-block">
                                      <i className="bi bi-clock me-1"></i>
                                      {meal.time} min
                                    </small>
                                  </div>
                                  <Badge bg="dark" className="mt-2">
                                    {meal.type}
                                  </Badge>
                                </>
                              ) : (
                                <>
                                  <i className="bi bi-plus text-muted mb-2 fs-4"></i>
                                  <small className="text-muted">{mealType}</small>
                                </>
                              )}
                            </Card.Body>
                          </Card>
                        </Col>
                      );
                    })}
                  </Row>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <Card className="mt-4 border-0" style={{ background: 'var(--black-80)' }}>
          <Card.Body>
            <h5 className="mb-3">Weekly Nutrition Summary</h5>
            <Row className="g-4">
              <Col md={3}>
                <div className="text-center p-3 rounded-3" style={{ background: 'var(--black-70)' }}>
                  <div className="fs-2 fw-bold text-primary">2,450</div>
                  <small className="text-muted">Avg Daily Calories</small>
                </div>
              </Col>
              <Col md={3}>
                <div className="text-center p-3 rounded-3" style={{ background: 'var(--black-70)' }}>
                  <div className="fs-2 fw-bold text-success">85g</div>
                  <small className="text-muted">Avg Protein</small>
                </div>
              </Col>
              <Col md={3}>
                <div className="text-center p-3 rounded-3" style={{ background: 'var(--black-70)' }}>
                  <div className="fs-2 fw-bold text-warning">280g</div>
                  <small className="text-muted">Avg Carbs</small>
                </div>
              </Col>
              <Col md={3}>
                <div className="text-center p-3 rounded-3" style={{ background: 'var(--black-70)' }}>
                  <div className="fs-2 fw-bold text-danger">75g</div>
                  <small className="text-muted">Avg Fat</small>
                </div>
              </Col>
            </Row>
          </Card.Body>
        </Card>

        <Modal
          show={showRecipeModal}
          onHide={() => setShowRecipeModal(false)}
          size="lg"
          className="modal-dark"
        >
          <Modal.Header closeButton>
            <Modal.Title>Add Recipe for {selectedDay} - {selectedMeal}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="row g-3">
              {sampleRecipes
                .filter(recipe => recipe.type === selectedMeal.toLowerCase())
                .map(recipe => (
                  <div key={recipe.id} className="col-md-6">
                    <Card 
                      className="border-0" 
                      style={{ background: 'var(--black-70)', cursor: 'pointer' }}
                      onClick={() => {
                        addMeal(selectedDay, selectedMeal, recipe);
                        setShowRecipeModal(false);
                      }}
                    >
                      <Card.Body>
                        <h6>{recipe.title}</h6>
                        <small className="text-muted">{recipe.time} minutes</small>
                      </Card.Body>
                    </Card>
                  </div>
                ))}
            </div>
          </Modal.Body>
        </Modal>
      </Container>
    </motion.div>
  );
};

export default MealPlanner;