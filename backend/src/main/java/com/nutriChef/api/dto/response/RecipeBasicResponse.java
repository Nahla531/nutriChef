package com.nutriChef.api.dto.response;

/**
 * Basic information about a recipe.
 * Used for search results or grid/list views.
 *
 * @param id              unique Spoonacular recipe ID
 * @param title           title of the recipe
 * @param image           URL of the recipe image
 * @param summary         short description of the recipe
 * @param readyInMinutes  prep + cook time in minutes
 * @param totalCalories   total calories per serving (kcal)
 */
public record RecipeBasicResponse(
        Long id,
        String title,
        String image,
        String summary,
        Integer readyInMinutes,
        Double totalCalories
) {}
