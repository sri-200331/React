import React, { useState } from 'react';
import { Form, Accordion, Badge } from 'react-bootstrap';

const Filters = ({ onFilterChange }) => {
  const [filters, setFilters] = useState({
    diet: [],
    cuisine: [],
    intolerances: [],
    maxReadyTime: 60,
    sort: 'popularity'
  });

  const dietOptions = [
    'Vegetarian', 'Vegan', 'Gluten Free', 'Ketogenic', 'Lacto-Vegetarian',
    'Ovo-Vegetarian', 'Pescetarian', 'Paleo', 'Primal', 'Whole30'
  ];

  const cuisineOptions = [
    'Italian', 'Mexican', 'Chinese', 'Indian', 'American',
    'Mediterranean', 'French', 'Thai', 'Japanese', 'Greek'
  ];

  const intoleranceOptions = [
    'Dairy', 'Egg', 'Gluten', 'Grain', 'Peanut',
    'Seafood', 'Sesame', 'Shellfish', 'Soy', 'Sulfite'
  ];

  const handleCheckboxChange = (category, value) => {
    const newFilters = { ...filters };
    if (newFilters[category].includes(value)) {
      newFilters[category] = newFilters[category].filter(item => item !== value);
    } else {
      newFilters[category] = [...newFilters[category], value];
    }
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleSliderChange = (value) => {
    const newFilters = { ...filters, maxReadyTime: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <div className="filters-section">
      <h5 className="mb-3">
        <i className="bi bi-funnel me-2"></i>
        Filters
      </h5>
      
      <Accordion defaultActiveKey="0" className="mb-3">
        <Accordion.Item eventKey="0">
          <Accordion.Header>Dietary Preferences</Accordion.Header>
          <Accordion.Body>
            {dietOptions.map((diet) => (
              <Form.Check
                key={diet}
                type="checkbox"
                id={`diet-${diet}`}
                label={diet}
                checked={filters.diet.includes(diet)}
                onChange={() => handleCheckboxChange('diet', diet)}
                className="mb-2"
              />
            ))}
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>
      
      <div className="mb-3">
        <label className="form-label">
          Max Cooking Time: <Badge bg="info">{filters.maxReadyTime} min</Badge>
        </label>
        <Form.Range
          min="10"
          max="120"
          step="5"
          value={filters.maxReadyTime}
          onChange={(e) => handleSliderChange(e.target.value)}
        />
      </div>
      
      <div className="d-grid">
        <button 
          className="btn btn-outline-secondary"
          onClick={() => setFilters({
            diet: [],
            cuisine: [],
            intolerances: [],
            maxReadyTime: 60,
            sort: 'popularity'
          })}
        >
          <i className="bi bi-x-circle me-1"></i>
          Clear All Filters
        </button>
      </div>
    </div>
  );
};

export default Filters;