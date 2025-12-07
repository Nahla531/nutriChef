package com.nutriChef.api.dto.response;

import java.util.List;

/**
 * Detailed recipe information including nutrition and ingredients.
 * Used for single recipe view with full details.
 *
 * @param id             unique Spoonacular recipe ID
 * @param title          title of the recipe
 * @param image          URL of the recipe image
 * @param summary        short description of the recipe
 * @param sourceUrl      original source URL of the recipe
 * @param readyInMinutes total time to prepare the recipe
 * @param servings       number of servings
 * @param totalCalories  total calories per serving (kcal)
 * @param ingredients    list of ingredients with per-ingredient calories
 * @param instructions   cooking instructions
 */
public record RecipeDetailResponse(
        Long id,
        String title,
        String image,
        String summary,
        String sourceUrl,
        Integer readyInMinutes,
        Integer servings,
        Double totalCalories,
        List<IngredientResponse> ingredients,
        String instructions
) {}
