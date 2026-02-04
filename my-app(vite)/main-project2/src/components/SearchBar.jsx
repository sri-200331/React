import React, { useState } from 'react';
import { Form, InputGroup, Button } from 'react-bootstrap';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  return (
    <Form onSubmit={handleSubmit} className="mb-4">
      <InputGroup className="shadow-sm">
        <Form.Control
          type="search"
          placeholder="Search for recipes (e.g., pasta, chicken, vegetarian...)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="py-3 border-0"
        />
        <Button 
          type="submit" 
          variant="primary-custom" 
          className="px-4 border-0"
        >
          <i className="bi bi-search me-2"></i>
          Search
        </Button>
      </InputGroup>
    </Form>
  );
};

export default SearchBar;