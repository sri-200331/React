import React from 'react';
import { Container } from 'react-bootstrap';
import { motion } from 'framer-motion';
import Favorites from '../components/Favorites';

const FavoritesPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Container className="py-4">
        <Favorites />
      </Container>
    </motion.div>
  );
};

export default FavoritesPage;