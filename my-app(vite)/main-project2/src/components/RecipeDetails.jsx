import React from 'react';
import { Card, ListGroup, Badge, Button, Row, Col } from 'react-bootstrap';

const RecipeDetails = ({ recipe }) => {
  if (!recipe) return null;

  return (
    <div className="recipe-details">
      <Row className="g-4">
        <Col lg={8}>
          <Card className="border-0 shadow-sm">
            <Card.Img 
              variant="top" 
              src={recipe.image} 
              className="rounded-top"
              style={{ height: '400px', objectFit: 'cover' }}
            />
            <Card.Body>
              <div className="d-flex justify-content-between align-items-start mb-3">
                <Card.Title className="h2">{recipe.title}</Card.Title>
                <Button variant="outline-danger">
                  <i className="bi bi-heart"></i> Save
                </Button>
              </div>
              
              <div className="d-flex flex-wrap gap-3 mb-4">
                <Badge bg="info" className="fs-6 p-2">
                  <i className="bi bi-clock me-1"></i>
                  {recipe.readyInMinutes} minutes
                </Badge>
                <Badge bg="success" className="fs-6 p-2">
                  <i className="bi bi-people me-1"></i>
                  Serves {recipe.servings}
                </Badge>
                <Badge bg="warning" className="fs-6 p-2">
                  <i className="bi bi-fire me-1"></i>
                  {recipe.calories || '350'} calories
                </Badge>
              </div>
              
              <Card.Text dangerouslySetInnerHTML={{ __html: recipe.summary }} />
            </Card.Body>
          </Card>
        </Col>
        
        <Col lg={4}>
          <Card className="border-0 shadow-sm mb-4">
            <Card.Header className="bg-primary text-white">
              <h5 className="mb-0">
                <i className="bi bi-list-check me-2"></i>
                Ingredients
              </h5>
            </Card.Header>
            <ListGroup variant="flush">
              {recipe.extendedIngredients?.map((ingredient, index) => (
                <ListGroup.Item key={index}>
                  <div className="form-check">
                    <input 
                      className="form-check-input" 
                      type="checkbox" 
                      id={`ingredient-${index}`}
                    />
                    <label className="form-check-label" htmlFor={`ingredient-${index}`}>
                      {ingredient.original}
                    </label>
                  </div>
                </ListGroup.Item>
              )) || (
                <ListGroup.Item>No ingredients listed</ListGroup.Item>
              )}
            </ListGroup>
          </Card>
          
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-success text-white">
              <h5 className="mb-0">
                <i className="bi bi-card-checklist me-2"></i>
                Instructions
              </h5>
            </Card.Header>
            <Card.Body>
              <ol className="list-group list-group-numbered">
                {recipe.analyzedInstructions?.[0]?.steps?.map((step) => (
                  <li key={step.number} className="list-group-item border-0">
                    {step.step}
                  </li>
                )) || (
                  <p>No instructions available</p>
                )}
              </ol>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default RecipeDetails;