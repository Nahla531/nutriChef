package com.nutriChef.api.exception;

/**
 * Exception thrown when a recipe is not found.
 */
public class RecipeNotFoundException extends RuntimeException {
    
    public RecipeNotFoundException(Long recipeId) {
        super("Recipe with ID " + recipeId + " not found");
    }
    
    public RecipeNotFoundException(String message) {
        super(message);
    }
}

