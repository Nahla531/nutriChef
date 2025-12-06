package com.nutriChef.api.service;

import com.nutriChef.api.client.SpoonacularClient;
import com.nutriChef.api.dto.request.RecipeExcludeIngredientsRequest;
import com.nutriChef.api.dto.request.RecipeSearchRequest;
import com.nutriChef.api.dto.response.IngredientResponse;
import com.nutriChef.api.dto.response.RecipeBasicResponse;
import com.nutriChef.api.dto.response.RecipeDetailResponse;
import com.nutriChef.api.dto.response.RecipeSearchResponse;
import com.nutriChef.api.dto.spoonacular.SpoonacularRecipeInformation;
import com.nutriChef.api.dto.spoonacular.SpoonacularRecipeSearchResponse;
import com.nutriChef.api.dto.spoonacular.SpoonacularRecipeSearchResult;
import com.nutriChef.api.exception.RecipeNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Collectors;

/**
 * Domain service for recipe search, detail retrieval, and calorie adjustment.
 * <p>
 * This service hides Spoonacular details from controllers and maps external
 * responses into NutriChef's public DTOs.
 */
@Service
public class RecipeService {

    private final SpoonacularClient spoonacularClient;
    private final CalorieService calorieService;

    public RecipeService(SpoonacularClient spoonacularClient, CalorieService calorieService) {
        this.spoonacularClient = spoonacularClient;
        this.calorieService = calorieService;
    }

    /**
     * Search recipes using Spoonacular's complexSearch and map to NutriChef DTOs.
     */
    public RecipeSearchResponse searchRecipes(RecipeSearchRequest request) {
        SpoonacularRecipeSearchResponse external = spoonacularClient.searchRecipes(request);

        List<SpoonacularRecipeSearchResult> externalResults =
                external != null && external.results() != null
                        ? external.results()
                        : Collections.emptyList();

        List<RecipeBasicResponse> mappedResults = externalResults.stream()
                .map(this::mapToRecipeBasicResponse)
                .toList();

        int totalResults = external != null && external.totalResults() != null
                ? external.totalResults()
                : mappedResults.size();
        int number = external != null && external.number() != null
                ? external.number()
                : mappedResults.size();
        int offset = external != null && external.offset() != null
                ? external.offset()
                : 0;

        return new RecipeSearchResponse(mappedResults, totalResults, number, offset);
    }

    /**
     * Get full recipe details including ingredients and total calories.
     */
    public RecipeDetailResponse getRecipeDetail(long recipeId) {
        SpoonacularRecipeInformation external = spoonacularClient.getRecipeInformation(recipeId);
        if (external == null || external.id() == null) {
            throw new RecipeNotFoundException(recipeId);
        }
        List<IngredientResponse> ingredients = mapToIngredientResponses(external);
        Double totalCalories = calorieService.calculateTotalCalories(ingredients);
        return mapToRecipeDetailResponse(external, ingredients, totalCalories);
    }

    /**
     * Exclude ingredients from a recipe and recalculate total calories.
     * <p>
     * This method always returns a RecipeDetailResponse representing the recipe
     * after exclusions have been applied.
     */
    public RecipeDetailResponse excludeIngredients(long recipeId, RecipeExcludeIngredientsRequest request) {
        SpoonacularRecipeInformation external = spoonacularClient.getRecipeInformation(recipeId);
        if (external == null || external.id() == null) {
            throw new RecipeNotFoundException(recipeId);
        }

        List<IngredientResponse> allIngredients = mapToIngredientResponses(external);
        Set<Long> excludedIds = request.excludeIngredientIds() == null
                ? Collections.emptySet()
                : request.excludeIngredientIds().stream()
                .filter(Objects::nonNull)
                .collect(Collectors.toSet());

        List<IngredientResponse> remainingIngredients = allIngredients.stream()
                .filter(ingredient -> ingredient.id() == null || !excludedIds.contains(ingredient.id()))
                .toList();

        Double adjustedTotalCalories = calorieService.calculateTotalCalories(remainingIngredients);

        return mapToRecipeDetailResponse(external, remainingIngredients, adjustedTotalCalories);
    }

    // -------------------------------------------------------------------------
    // Mapping helpers
    // -------------------------------------------------------------------------

    private RecipeBasicResponse mapToRecipeBasicResponse(SpoonacularRecipeSearchResult result) {
        Double totalCalories = null;
        if (result.nutrition() != null && result.nutrition().nutrients() != null) {
            totalCalories = calorieService.extractCalories(result.nutrition().nutrients());
        }
        return new RecipeBasicResponse(
                result.id(),
                result.title(),
                result.image(),
                null, // summary is not present in complexSearch results; can be enriched later if needed
                result.readyInMinutes(),
                totalCalories
        );
    }

    private List<IngredientResponse> mapToIngredientResponses(SpoonacularRecipeInformation external) {
        if (external == null || external.nutrition() == null || external.nutrition().ingredients() == null) {
            return Collections.emptyList();
        }

        return calorieService.toIngredientResponses(external.nutrition().ingredients());
    }

    private RecipeDetailResponse mapToRecipeDetailResponse(SpoonacularRecipeInformation external,
                                                           List<IngredientResponse> ingredients,
                                                           Double totalCalories) {
        if (external == null) {
            // Defensive fallback; in practice you may want to throw a not-found exception instead.
            return new RecipeDetailResponse(
                    null, null, null, null, null,
                    null, null,
                    totalCalories,
                    ingredients,
                    null
            );
        }

        return new RecipeDetailResponse(
                external.id(),
                external.title(),
                external.image(),
                external.summary(),
                external.sourceUrl(),
                external.readyInMinutes(),
                external.servings(),
                totalCalories,
                ingredients,
                external.instructions()
        );
    }

}


