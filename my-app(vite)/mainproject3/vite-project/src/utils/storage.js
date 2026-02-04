// Local storage utilities
const STORAGE_KEYS = {
  FAVORITES: 'flavorverse_favorites',
  MEAL_PLAN: 'flavorverse_meal_plan',
  SHOPPING_LIST: 'flavorverse_shopping_list',
  USER_PREFERENCES: 'flavorverse_user_preferences',
};

export const storage = {
  // Favorites
  getFavorites: () => {
    try {
      const favorites = localStorage.getItem(STORAGE_KEYS.FAVORITES);
      return favorites ? JSON.parse(favorites) : [];
    } catch (error) {
      console.error('Error getting favorites:', error);
      return [];
    }
  },

  saveFavorites: (favorites) => {
    try {
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
      return true;
    } catch (error) {
      console.error('Error saving favorites:', error);
      return false;
    }
  },

  addToFavorites: (recipe) => {
    const favorites = storage.getFavorites();
    if (!favorites.some(fav => fav.id === recipe.id)) {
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
  getMealPlan: () => {
    try {
      const mealPlan = localStorage.getItem(STORAGE_KEYS.MEAL_PLAN);
      return mealPlan ? JSON.parse(mealPlan) : {};
    } catch (error) {
      console.error('Error getting meal plan:', error);
      return {};
    }
  },

  saveMealPlan: (plan) => {
    try {
      localStorage.setItem(STORAGE_KEYS.MEAL_PLAN, JSON.stringify(plan));
      return true;
    } catch (error) {
      console.error('Error saving meal plan:', error);
      return false;
    }
  },

  // Shopping List
  getShoppingList: () => {
    try {
      const list = localStorage.getItem(STORAGE_KEYS.SHOPPING_LIST);
      return list ? JSON.parse(list) : [];
    } catch (error) {
      console.error('Error getting shopping list:', error);
      return [];
    }
  },

  saveShoppingList: (list) => {
    try {
      localStorage.setItem(STORAGE_KEYS.SHOPPING_LIST, JSON.stringify(list));
      return true;
    } catch (error) {
      console.error('Error saving shopping list:', error);
      return false;
    }
  },

  addToShoppingList: (item) => {
    const list = storage.getShoppingList();
    if (!list.some(listItem => listItem.id === item.id)) {
      list.push(item);
      storage.saveShoppingList(list);
    }
  },

  removeFromShoppingList: (itemId) => {
    const list = storage.getShoppingList();
    const updatedList = list.filter(item => item.id !== itemId);
    storage.saveShoppingList(updatedList);
  },

  // User Preferences
  getUserPreferences: () => {
    try {
      const prefs = localStorage.getItem(STORAGE_KEYS.USER_PREFERENCES);
      return prefs ? JSON.parse(prefs) : {
        theme: 'dark',
        dietaryRestrictions: [],
        defaultServings: 4,
        notifications: true,
      };
    } catch (error) {
      console.error('Error getting user preferences:', error);
      return {};
    }
  },

  saveUserPreferences: (preferences) => {
    try {
      localStorage.setItem(STORAGE_KEYS.USER_PREFERENCES, JSON.stringify(preferences));
      return true;
    } catch (error) {
      console.error('Error saving user preferences:', error);
      return false;
    }
  },

  // Clear all data
  clearAll: () => {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
  },
};