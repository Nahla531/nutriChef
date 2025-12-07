package com.nutriChef.api.dto.spoonacular;

import java.util.List;

/**
 * Nutrition block returned by Spoonacular.
 * Contains overall nutrients and per-ingredient nutrition details.
 */
public record SpoonacularNutrition(
        List<SpoonacularNutrient> nutrients,
        List<SpoonacularIngredientNutrition> ingredients
) {}


