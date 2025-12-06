package com.nutriChef.api.client;

import com.nutriChef.api.config.SpoonacularConfig;
import com.nutriChef.api.dto.request.RecipeSearchRequest;
import com.nutriChef.api.dto.spoonacular.SpoonacularRecipeInformation;
import com.nutriChef.api.dto.spoonacular.SpoonacularRecipeSearchResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

import java.util.List;
import java.util.Optional;

/**
 * Low-level HTTP client for the Spoonacular API.
 * <p>
 * Responsible only for calling Spoonacular and returning Spoonacular-specific DTOs.
 * Mapping to NutriChef DTOs and business logic is handled in the service layer.
 */
@Component
public class SpoonacularClient {

    private static final int DEFAULT_NUMBER = 10;
    private static final int DEFAULT_OFFSET = 0;

    private final RestClient restClient;
    private final SpoonacularConfig spoonacularConfig;

    public SpoonacularClient(RestClient.Builder builder, SpoonacularConfig spoonacularConfig) {
        this.spoonacularConfig = spoonacularConfig;
        this.restClient = builder
                .baseUrl(spoonacularConfig.baseUrl())
                .build();
    }

    /**
     * Call Spoonacular's /recipes/complexSearch endpoint.
     *
     * @param request high-level search request
     * @return typed Spoonacular search response
     */
    public SpoonacularRecipeSearchResponse searchRecipes(RecipeSearchRequest request) {
        int number = request.number() != null ? request.number() : DEFAULT_NUMBER;
        int offset = request.offset() != null ? request.offset() : DEFAULT_OFFSET;
        List<String> excludeIngredients = request.excludeIngredients();

        return restClient
                .get()
                .uri(uriBuilder -> uriBuilder
                        .path("/recipes/complexSearch")
                        .queryParam("apiKey", spoonacularConfig.key())
                        .queryParam("query", request.query())
                        .queryParam("number", number)
                        .queryParam("offset", offset)
                        .queryParam("addRecipeNutrition", true)
                        .queryParam("addRecipeInformation", true)
                        .queryParamIfPresent(
                                "excludeIngredients",
                                Optional.ofNullable(excludeIngredients)
                                        .filter(list -> !list.isEmpty())
                                        .map(list -> String.join(",", list))
                        )
                        .build())
                .retrieve()
                .body(SpoonacularRecipeSearchResponse.class);
    }

    /**
     * Call Spoonacular's /recipes/{id}/information endpoint with includeNutrition=true.
     *
     * @param recipeId Spoonacular recipe ID
     * @return typed Spoonacular recipe information response
     */
    public SpoonacularRecipeInformation getRecipeInformation(long recipeId) {
        return restClient
                .get()
                .uri(uriBuilder -> uriBuilder
                        .path("/recipes/{id}/information")
                        .queryParam("apiKey", spoonacularConfig.key())
                        .queryParam("includeNutrition", true)
                        .build(recipeId))
                .retrieve()
                .body(SpoonacularRecipeInformation.class);
    }
}

