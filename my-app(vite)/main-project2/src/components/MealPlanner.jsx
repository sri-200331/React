import React, { useState } from 'react';
import { Card, Button, Form, Row, Col } from 'react-bootstrap';

const MealPlanner = () => {
  const [planner, setPlanner] = useState({
    monday: { breakfast: null, lunch: null, dinner: null },
    tuesday: { breakfast: null, lunch: null, dinner: null },
    wednesday: { breakfast: null, lunch: null, dinner: null },
    thursday: { breakfast: null, lunch: null, dinner: null },
    friday: { breakfast: null, lunch: null, dinner: null },
    saturday: { breakfast: null, lunch: null, dinner: null },
    sunday: { breakfast: null, lunch: null, dinner: null },
  });

  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  const meals = ['breakfast', 'lunch', 'dinner'];

  const sampleRecipes = [
    { id: 1, title: 'Avocado Toast', time: '15', type: 'breakfast' },
    { id: 2, title: 'Chicken Salad', time: '20', type: 'lunch' },
    { id: 3, title: 'Pasta Carbonara', time: '30', type: 'dinner' },
    { id: 4, title: 'Smoothie Bowl', time: '10', type: 'breakfast' },
    { id: 5, title: 'Veggie Wrap', time: '15', type: 'lunch' },
  ];

  const addMeal = (day, mealType, recipe) => {
    setPlanner({
      ...planner,
      [day]: {
        ...planner[day],
        [mealType]: recipe
      }
    });
  };

  const removeMeal = (day, mealType) => {
    setPlanner({
      ...planner,
      [day]: {
        ...planner[day],
        [mealType]: null
      }
    });
  };

  return (
    <div className="meal-planner">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>
          <i className="bi bi-calendar-week me-2"></i>
          Weekly Meal Planner
        </h2>
        <Button variant="success">
          <i className="bi bi-printer me-1"></i>
          Print Plan
        </Button>
      </div>

      <Row className="g-3">
        {days.map((day) => (
          <Col xs={12} key={day}>
            <Card className="shadow-sm">
              <Card.Header className="bg-light">
                <h5 className="mb-0 text-capitalize">{day}</h5>
              </Card.Header>
              <Card.Body>
                <Row className="g-3">
                  {meals.map((meal) => (
                    <Col md={4} key={meal}>
                      <div className="border rounded p-3 h-100">
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <h6 className="mb-0 text-capitalize text-muted">{meal}</h6>
                          <Form.Select 
                            size="sm" 
                            style={{ width: 'auto' }}
                            onChange={(e) => {
                              const recipe = sampleRecipes.find(r => r.id === parseInt(e.target.value));
                              if (recipe) addMeal(day, meal, recipe);
                            }}
                          >
                            <option value="">Add recipe</option>
                            {sampleRecipes
                              .filter(r => r.type === meal || meal === 'dinner')
                              .map(recipe => (
                                <option key={recipe.id} value={recipe.id}>
                                  {recipe.title} ({recipe.time}min)
                                </option>
                              ))}
                          </Form.Select>
                        </div>
                        
                        {planner[day][meal] ? (
                          <div className="p-2 bg-success bg-opacity-10 rounded">
                            <div className="d-flex justify-content-between align-items-center">
                              <div>
                                <strong>{planner[day][meal].title}</strong>
                                <br />
                                <small className="text-muted">
                                  <i className="bi bi-clock me-1"></i>
                                  {planner[day][meal].time} minutes
                                </small>
                              </div>
                              <Button
                                variant="link"
                                size="sm"
                                className="text-danger p-0"
                                onClick={() => removeMeal(day, meal)}
                              >
                                <i className="bi bi-x-circle"></i>
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <div className="text-center p-3 text-muted">
                            <i className="bi bi-plus-circle d-block fs-4 mb-2"></i>
                            <small>Add a recipe</small>
                          </div>
                        )}
                      </div>
                    </Col>
                  ))}
                </Row>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default MealPlanner;