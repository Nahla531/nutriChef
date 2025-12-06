package com.nutriChef.api.dto.request;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

import java.util.List;

/**
 * Request DTO for excluding ingredients from a recipe and recalculating total calories.
 *
 * @param excludeIngredientIds list of ingredient IDs to exclude from the recipe (must not be empty)
 */
public record RecipeExcludeIngredientsRequest(
        @NotEmpty
        List<@NotNull Long> excludeIngredientIds
) {}

