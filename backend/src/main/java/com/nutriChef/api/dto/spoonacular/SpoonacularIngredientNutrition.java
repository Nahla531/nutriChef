package com.nutriChef.api.dto.spoonacular;

import java.util.List;

/**
 * Per-ingredient nutrition entry in Spoonacular's nutrition.ingredients[] array.
 * Used to derive calories per ingredient.
 */
public record SpoonacularIngredientNutrition(
        Long id,
        String name,
        Double amount,
        String unit,
        List<SpoonacularNutrient> nutrients
) {}


