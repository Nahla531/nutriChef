package com.nutriChef.api.dto.spoonacular;

/**
 * Represents a single nutrient entry in Spoonacular responses.
 * Used mainly to extract calories.
 *
 * Example (from Spoonacular):
 * {
 *   "name": "Calories",
 *   "amount": 696.45,
 *   "unit": "kcal"
 * }
 */
public record SpoonacularNutrient(
        String name,
        Double amount,
        String unit
) {}


