package com.nutriChef.api.dto.spoonacular;

import java.util.List;

/**
 * Subset of Spoonacular's /recipes/{id}/information response
 * containing the fields needed by NutriChef.
 */
public record SpoonacularRecipeInformation(
        Long id,
        String title,
        String image,
        String summary,
        String sourceUrl,
        Integer readyInMinutes,
        Integer servings,
        String instructions,
        List<SpoonacularExtendedIngredient> extendedIngredients,
        SpoonacularNutrition nutrition
) {}


