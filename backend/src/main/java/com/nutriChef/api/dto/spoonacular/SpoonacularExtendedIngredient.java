package com.nutriChef.api.dto.spoonacular;

/**
 * Represents an entry from Spoonacular's extendedIngredients[] array
 * in the recipe information response.
 */
public record SpoonacularExtendedIngredient(
        Long id,
        String name,
        Double amount,
        String unit
) {}


