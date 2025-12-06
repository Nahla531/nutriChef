package com.nutriChef.api.dto.response;

/**
 * Ingredient information for a recipe.
 * Includes calories to support exclusion and calorie recalculation.
 *
 * @param id       unique Spoonacular ingredient ID
 * @param name     name of the ingredient
 * @param amount   quantity of the ingredient
 * @param unit     unit of measurement (e.g., "cup", "g", "tbsp")
 * @param calories calories contributed by this ingredient
 */
public record IngredientResponse(
        Long id,
        String name,
        Double amount,
        String unit,
        Double calories
) {}
