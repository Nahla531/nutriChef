package com.nutriChef.api.dto.response;

import java.util.List;

/**
 * Wrapper for paginated recipe search results.
 * Contains basic recipe info, pagination info, and total results count.
 *
 * @param results      list of basic recipe info
 * @param totalResults total number of recipes matching the search
 * @param number       number of recipes returned in this page
 * @param offset       starting index of this page
 */

public record RecipeSearchResponse(
        List<RecipeBasicResponse> results,
        int totalResults,
        int number,
        int offset
) {}
