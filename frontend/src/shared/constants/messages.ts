export const UI_MESSAGES = {
  // App
  appName: 'NutriChef',
  skipToMainContent: 'Skip to main content',

  // Search
  searchPageTitle: 'Find Recipes',
  searchRecipesLabel: 'Search Recipes',
  excludeIngredientsLabel: 'Exclude Ingredients',
  excludeIngredientsOptional: '(optional)',
  excludeIngredientsHint: 'Separate multiple ingredients with commas.',
  searchPlaceholder: 'e.g., pasta, chicken, salad...',
  excludePlaceholder: 'e.g., cheese, tomato, milk',
  searchButton: 'Search',
  searchingButton: 'Searching...',
  noRecipesFound: 'No recipes found. Try a different search.',
  loadingRecipes: 'Loading recipes...',
  recipesFound: (count: number) => `${count} recipes found`,

  // Recipe Card
  viewDetails: 'View Details →',
  viewDetailsFor: (title: string) => `View details for ${title}`,
  readyInMinutes: (minutes: number) => `Ready in ${minutes} minutes`,
  calories: (cal: number) => `${cal} calories`,
  minutesShort: (minutes: number) => `${minutes} min`,
  caloriesShort: (cal: number) => `${cal} Cal`,

  // Recipe Detail
  backToSearch: '← Back to Search',
  recipeDetailTitle: 'Recipe Detail',
  overview: 'Overview',
  instructions: 'Instructions',
  nutritionFacts: 'Nutrition Facts',
  perServing: 'per serving',
  caloriesLabel: 'Calories',
  adjustedCalories: 'Adjusted based on exclusions',
  breakdownEstimate: 'Breakdown estimates based on ingredients.',
  ingredientsTitle: 'Ingredients',
  resetAll: 'Reset All',
  excludeIngredientsInstructions:
    'Uncheck items to simulate exclusion & recalculate calories.',
  noIngredientsAvailable: 'No ingredients available.',
  loadingRecipe: 'Loading recipe...',
  recipeLoadError: 'Failed to load recipe. Please try again.',

  // Accessibility
  loadingRecipeAnnouncement: 'Loading recipe...',
  recipeResults: 'Recipe results',
  excludeIngredient: (name: string) => `Exclude ${name}`,
  includeIngredient: (name: string) => `Include ${name}`,

  // Footer
  copyright: (year: number) => `© ${year} NutriChef. All rights reserved.`,

  // Errors
  genericError: 'Something went wrong. Please try again.',
  networkError: 'Network error. Please check your connection.',
  parsingError: 'Failed to process server response. Please try again.',
  timeoutError: 'Request timed out. Please check your connection and try again.',

  // Error Titles
  errorTitle: 'Error',
  networkErrorTitle: 'Network Error',
  invalidRequestTitle: 'Invalid Request',
  apiNotFoundTitle: 'Not Found',
  tooManyRequestsTitle: 'Too Many Requests',
  serverErrorTitle: 'Server Error',
  serviceUnavailableTitle: 'Service Unavailable',

  // Error Pages
  notFoundTitle: 'Page Not Found',
  notFoundMessage: "Sorry, the page you're looking for doesn't exist or has been moved.",
  notFoundHint: 'Looking for recipes? Try searching from the home page.',
  goBack: 'Go Back',
  tryAgain: 'Try Again',
  goHome: 'Go Home',
  routeErrorTitle: 'Oops! Something went wrong',
  routeErrorMessage: 'We encountered an unexpected error. Please try again.',
} as const

