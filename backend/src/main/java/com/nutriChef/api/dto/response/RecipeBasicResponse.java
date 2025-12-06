package com.nutriChef.api.dto.response;

/**
 * Basic information about a recipe.
 * Used for search results or grid/list views.
 *
 * @param id            unique Spoonacular recipe ID
 * @param title         title of the recipe
 * @param image         URL of the recipe image
 * @param summary       short description of the recipe
 * @param totalCalories total calories per serving (kcal)
 */
public record RecipeBasicResponse(
        Long id,
        String title,
        String image,
        String summary,
        Double totalCalories
) {}
