package com.nutriChef.api.dto.request;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

import java.util.List;

/**
 * Request DTO for searching recipes.
 *
 * @param query             search query (e.g., "pasta", "chicken", "vegan dessert") - REQUIRED
 * @param excludeIngredients list of ingredient names/terms to exclude from search results - Optional
 * @param number            number of results to return (default: 10) - Optional, 1..100
 * @param offset            number of results to skip for pagination - Optional, >= 0
 */
public record RecipeSearchRequest(
        @NotBlank
        String query,
        List<String> excludeIngredients,
        @Min(1) @Max(100)
        Integer number,
        @Min(0) @Max(900)
        Integer offset
) {}

