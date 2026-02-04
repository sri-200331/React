import React from 'react';
import { Container } from 'react-bootstrap';
import { motion } from 'framer-motion';
import MealPlanner from '../components/MealPlanner';

const Planner = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Container className="py-4">
        <MealPlanner />
      </Container>
    </motion.div>
  );
};

export default Planner;