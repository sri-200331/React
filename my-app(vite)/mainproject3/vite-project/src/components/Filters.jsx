import React, { useState } from 'react';
import { Form, Accordion, Badge, Button } from 'react-bootstrap';
import { motion } from 'framer-motion';

const Filters = ({ onFilterChange }) => {
  const [filters, setFilters] = useState({
    diet: [],
    cuisine: [],
    cookingTime: 120,
    difficulty: [],
    rating: 0,
  });

  const dietOptions = [
    { id: 'vegetarian', label: 'Vegetarian', icon: '🥗', color: 'success' },
    { id: 'vegan', label: 'Vegan', icon: '🌱', color: 'success' },
    { id: 'gluten-free', label: 'Gluten Free', icon: '🌾', color: 'warning' },
    { id: 'keto', label: 'Keto', icon: '🥩', color: 'danger' },
  ];

  const cuisineOptions = [
    { id: 'italian', label: 'Italian', icon: '🍝' },
    { id: 'mexican', label: 'Mexican', icon: '🌮' },
    { id: 'asian', label: 'Asian', icon: '🍜' },
    { id: 'indian', label: 'Indian', icon: '🍛' },
  ];

  const difficultyOptions = [
    { id: 'easy', label: 'Easy', color: 'success' },
    { id: 'medium', label: 'Medium', color: 'warning' },
    { id: 'hard', label: 'Hard', color: 'danger' },
  ];

  const handleCheckboxChange = (category, value) => {
    const newFilters = { ...filters };
    const index = newFilters[category].indexOf(value);
    
    if (index > -1) {
      newFilters[category].splice(index, 1);
    } else {
      newFilters[category].push(value);
    }
    
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleRangeChange = (value) => {
    const newFilters = { ...filters, cookingTime: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleRatingChange = (value) => {
    const newFilters = { ...filters, rating: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearAllFilters = () => {
    const clearedFilters = {
      diet: [],
      cuisine: [],
      cookingTime: 120,
      difficulty: [],
      rating: 0,
    };
    setFilters(clearedFilters);
    onFilterChange(clearedFilters);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="filters-container"
      style={{
        background: 'var(--black-80)',
        borderRadius: '20px',
        padding: '2rem',
        border: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h5 className="mb-0 d-flex align-items-center gap-2">
          <i className="bi bi-funnel text-primary"></i>
          Filters
        </h5>
        <Button
          variant="link"
          className="text-muted p-0"
          onClick={clearAllFilters}
        >
          Clear All
        </Button>
      </div>

      <Accordion defaultActiveKey="0" className="mb-4">
        <Accordion.Item eventKey="0" className="border-0 bg-transparent mb-3">
          <Accordion.Header className="bg-dark border-0 rounded-3">
            <div className="d-flex align-items-center gap-2">
              <i className="bi bi-egg-fried text-success"></i>
              <span>Dietary Preferences</span>
            </div>
          </Accordion.Header>
          <Accordion.Body className="p-3">
            <div className="d-flex flex-wrap gap-2">
              {dietOptions.map((option) => (
                <motion.button
                  key={option.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  className={`btn btn-sm ${
                    filters.diet.includes(option.id)
                      ? `btn-${option.color}`
                      : 'btn-dark'
                  }`}
                  onClick={() => handleCheckboxChange('diet', option.id)}
                  style={{ borderRadius: '20px' }}
                >
                  <span className="me-1">{option.icon}</span>
                  {option.label}
                </motion.button>
              ))}
            </div>
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="1" className="border-0 bg-transparent mb-3">
          <Accordion.Header className="bg-dark border-0 rounded-3">
            <div className="d-flex align-items-center gap-2">
              <i className="bi bi-globe text-primary"></i>
              <span>Cuisine Type</span>
            </div>
          </Accordion.Header>
          <Accordion.Body className="p-3">
            <div className="d-flex flex-wrap gap-2">
              {cuisineOptions.map((option) => (
                <motion.button
                  key={option.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  className={`btn btn-sm ${
                    filters.cuisine.includes(option.id)
                      ? 'btn-primary'
                      : 'btn-dark'
                  }`}
                  onClick={() => handleCheckboxChange('cuisine', option.id)}
                  style={{ borderRadius: '20px' }}
                >
                  <span className="me-1">{option.icon}</span>
                  {option.label}
                </motion.button>
              ))}
            </div>
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="2" className="border-0 bg-transparent mb-3">
          <Accordion.Header className="bg-dark border-0 rounded-3">
            <div className="d-flex align-items-center gap-2">
              <i className="bi bi-clock text-warning"></i>
              <span>Cooking Time</span>
            </div>
          </Accordion.Header>
          <Accordion.Body className="p-3">
            <div className="mb-3">
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Max: {filters.cookingTime} min</span>
                <Badge bg="dark">
                  Up to {filters.cookingTime} min
                </Badge>
              </div>
              <Form.Range
                min={10}
                max={120}
                step={5}
                value={filters.cookingTime}
                onChange={(e) => handleRangeChange(parseInt(e.target.value))}
              />
            </div>
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="3" className="border-0 bg-transparent mb-3">
          <Accordion.Header className="bg-dark border-0 rounded-3">
            <div className="d-flex align-items-center gap-2">
              <i className="bi bi-lightning-charge text-danger"></i>
              <span>Difficulty Level</span>
            </div>
          </Accordion.Header>
          <Accordion.Body className="p-3">
            <div className="d-flex flex-wrap gap-2">
              {difficultyOptions.map((option) => (
                <motion.button
                  key={option.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  className={`btn btn-sm ${
                    filters.difficulty.includes(option.id)
                      ? `btn-${option.color}`
                      : 'btn-dark'
                  }`}
                  onClick={() => handleCheckboxChange('difficulty', option.id)}
                  style={{ borderRadius: '20px' }}
                >
                  {option.label}
                </motion.button>
              ))}
            </div>
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="4" className="border-0 bg-transparent">
          <Accordion.Header className="bg-dark border-0 rounded-3">
            <div className="d-flex align-items-center gap-2">
              <i className="bi bi-star text-warning"></i>
              <span>Minimum Rating</span>
            </div>
          </Accordion.Header>
          <Accordion.Body className="p-3">
            <div className="mb-3">
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">{filters.rating}+ stars</span>
                <Badge bg="dark" className="d-flex align-items-center gap-1">
                  <i className="bi bi-star-fill text-warning"></i>
                  {filters.rating}
                </Badge>
              </div>
              <Form.Range
                min={0}
                max={5}
                step={0.5}
                value={filters.rating}
                onChange={(e) => handleRatingChange(parseFloat(e.target.value))}
              />
            </div>
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>

      <div className="mt-4">
        <small className="text-muted d-block mb-2">Active Filters:</small>
        <div className="d-flex flex-wrap gap-2">
          {filters.diet.map((diet) => (
            <Badge key={diet} bg="success" className="px-3 py-2">
              {dietOptions.find(d => d.id === diet)?.label}
              <button
                type="button"
                className="btn-close btn-close-white ms-2"
                style={{ fontSize: '0.6rem' }}
                onClick={() => handleCheckboxChange('diet', diet)}
                aria-label="Remove"
              />
            </Badge>
          ))}
          {filters.cookingTime < 120 && (
            <Badge bg="warning" className="px-3 py-2">
              Under {filters.cookingTime} min
              <button
                type="button"
                className="btn-close btn-close-white ms-2"
                style={{ fontSize: '0.6rem' }}
                onClick={() => handleRangeChange(120)}
                aria-label="Remove"
              />
            </Badge>
          )}
          {filters.rating > 0 && (
            <Badge bg="info" className="px-3 py-2">
              {filters.rating}+ stars
              <button
                type="button"
                className="btn-close btn-close-white ms-2"
                style={{ fontSize: '0.6rem' }}
                onClick={() => handleRatingChange(0)}
                aria-label="Remove"
              />
            </Badge>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Filters;