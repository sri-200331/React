// Local storage utilities for favorites and meal plans

export const storage = {
  // Favorites
  getFavorites: () => {
    const favorites = localStorage.getItem('recipeFavorites');
    return favorites ? JSON.parse(favorites) : [];
  },

  saveFavorites: (favorites) => {
    localStorage.setItem('recipeFavorites', JSON.stringify(favorites));
  },

  addToFavorites: (recipe) => {
    const favorites = storage.getFavorites();
    if (!favorites.find(fav => fav.id === recipe.id)) {
      favorites.push(recipe);
      storage.saveFavorites(favorites);
    }
  },

  removeFromFavorites: (recipeId) => {
    const favorites = storage.getFavorites();
    const updatedFavorites = favorites.filter(recipe => recipe.id !== recipeId);
    storage.saveFavorites(updatedFavorites);
  },

  isFavorite: (recipeId) => {
    const favorites = storage.getFavorites();
    return favorites.some(recipe => recipe.id === recipeId);
  },

  // Meal Plans
  getMealPlan: (week) => {
    const mealPlans = localStorage.getItem('mealPlans') || '{}';
    return JSON.parse(mealPlans)[week] || {};
  },

  saveMealPlan: (week, plan) => {
    const mealPlans = localStorage.getItem('mealPlans') || '{}';
    const parsedPlans = JSON.parse(mealPlans);
    parsedPlans[week] = plan;
    localStorage.setItem('mealPlans', JSON.stringify(parsedPlans));
  },

  // Shopping List
  getShoppingList: () => {
    const list = localStorage.getItem('shoppingList');
    return list ? JSON.parse(list) : [];
  },

  saveShoppingList: (list) => {
    localStorage.setItem('shoppingList', JSON.stringify(list));
  },

  addToShoppingList: (ingredient) => {
    const list = storage.getShoppingList();
    if (!list.find(item => item.id === ingredient.id)) {
      list.push(ingredient);
      storage.saveShoppingList(list);
    }
  },

  clearAll: () => {
    localStorage.removeItem('recipeFavorites');
    localStorage.removeItem('mealPlans');
    localStorage.removeItem('shoppingList');
  }
};