import React, { useState } from 'react';
import { Form, InputGroup, Button } from 'react-bootstrap';
import { motion } from 'framer-motion';

const SearchBar = ({ onSearch, placeholder, className }) => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  const handleClear = () => {
    setQuery('');
    onSearch('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`search-bar-container ${className}`}
    >
      <Form onSubmit={handleSubmit} className="w-100">
        <InputGroup className="position-relative">
          <Form.Control
            type="search"
            placeholder={placeholder || "Search recipes, ingredients, or chefs..."}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={`search-input py-3 px-4 ${isFocused ? 'focused' : ''}`}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '2px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '50px',
              color: 'var(--text-white)',
              fontSize: '1.1rem',
              transition: 'all 0.3s ease',
            }}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
          
          {query && (
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              type="button"
              className="btn btn-link position-absolute"
              style={{
                right: '60px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-gray)',
                zIndex: 10,
              }}
              onClick={handleClear}
            >
              <i className="bi bi-x"></i>
            </motion.button>
          )}
          
          <Button
            type="submit"
            className="search-btn position-absolute"
            style={{
              right: '5px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'var(--primary-gradient)',
              border: 'none',
              width: '50px',
              height: '50px',
              borderRadius: '50%',
            }}
          >
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <i className="bi bi-search"></i>
            </motion.div>
          </Button>
        </InputGroup>
        
        <div className="search-tags mt-3 d-flex gap-2 flex-wrap justify-content-center">
          {['Pasta', 'Chicken', 'Vegetarian', 'Dessert', 'Quick', 'Healthy'].map((tag) => (
            <motion.span
              key={tag}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="badge bg-dark text-white px-3 py-2"
              style={{ 
                cursor: 'pointer',
                borderRadius: '20px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                fontSize: '0.9rem',
              }}
              onClick={() => {
                setQuery(tag);
                onSearch(tag);
              }}
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </Form>
    </motion.div>
  );
};

export default SearchBar;