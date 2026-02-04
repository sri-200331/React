import React from 'react';
import { Container } from 'react-bootstrap';
import MealPlanner from '../components/MealPlanner';

const Planner = () => {
  return (
    <Container className="py-4">
      <MealPlanner />
    </Container>
  );
};

export default Planner;