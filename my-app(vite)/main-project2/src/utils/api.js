// API utility functions for Spoonacular API
const API_KEY = 'your_api_key_here'; // Replace with actual API key
const BASE_URL = 'https://api.spoonacular.com';

export const fetchRecipes = async (query = '', filters = {}) => {
  try {
    const params = new URLSearchParams({
      apiKey: API_KEY,
      query: query || 'pasta',
      number: 12,
      addRecipeInformation: true,
      ...filters
    });

    const response = await fetch(`${BASE_URL}/recipes/complexSearch?${params}`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch recipes');
    }

    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error('Error fetching recipes:', error);
    throw error;
  }
};

export const fetchRecipeDetails = async (id) => {
  try {
    const response = await fetch(
      `${BASE_URL}/recipes/${id}/information?apiKey=${API_KEY}&includeNutrition=true`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch recipe details');
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching recipe details:', error);
    throw error;
  }
};

export const fetchRandomRecipes = async (count = 6) => {
  try {
    const response = await fetch(
      `${BASE_URL}/recipes/random?apiKey=${API_KEY}&number=${count}`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch random recipes');
    }

    const data = await response.json();
    return data.recipes;
  } catch (error) {
    console.error('Error fetching random recipes:', error);
    throw error;
  }
};