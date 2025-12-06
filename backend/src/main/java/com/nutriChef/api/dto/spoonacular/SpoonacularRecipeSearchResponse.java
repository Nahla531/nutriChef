package com.nutriChef.api.dto.spoonacular;

import java.util.List;

/**
 * Wrapper for Spoonacular complexSearch response.
 */
public record SpoonacularRecipeSearchResponse(
        List<SpoonacularRecipeSearchResult> results,
        Integer offset,
        Integer number,
        Integer totalResults
) {}


