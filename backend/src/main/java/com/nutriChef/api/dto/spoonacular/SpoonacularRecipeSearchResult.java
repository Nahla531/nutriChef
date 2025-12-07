package com.nutriChef.api.dto.spoonacular;

/**
 * Single recipe entry from Spoonacular's complexSearch results.
 * Only includes fields needed for our search/grid view and calories.
 */
public record SpoonacularRecipeSearchResult(
        Long id,
        String title,
        String image,
        Integer readyInMinutes,
        SpoonacularNutrition nutrition
) {}


