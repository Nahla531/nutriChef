package com.nutriChef.api.controller;

import com.nutriChef.api.dto.request.RecipeExcludeIngredientsRequest;
import com.nutriChef.api.dto.request.RecipeSearchRequest;
import com.nutriChef.api.dto.response.RecipeDetailResponse;
import com.nutriChef.api.dto.response.RecipeSearchResponse;
import com.nutriChef.api.service.RecipeService;
import jakarta.validation.Valid;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * REST controller exposing NutriChef recipe endpoints.
 *
 * Base path: /api/recipes
 *
 * - GET /api/recipes/search            : search for recipes with optional filters
 * - GET /api/recipes/{id}              : get detailed recipe information
 * - POST /api/recipes/{id}/exclude     : exclude ingredients and get updated calories
 */
@RestController
@RequestMapping("/api/recipes")
@Validated
public class RecipeController {

    private final RecipeService recipeService;

    public RecipeController(RecipeService recipeService) {
        this.recipeService = recipeService;
    }

    /**
     * Search for recipes based on a query and optional filters.
     *
     * Example:
     * GET /api/recipes/search?query=pasta&excludeIngredients=cheese,tomato&number=10&offset=0
     */
    @GetMapping("/search")
    public RecipeSearchResponse searchRecipes(@Valid RecipeSearchRequest request) {
        return recipeService.searchRecipes(request);
    }

    /**
     * Get detailed recipe information including ingredients and total calories.
     */
    @GetMapping("/{id}")
    public RecipeDetailResponse getRecipeDetail(@PathVariable long id) {
        return recipeService.getRecipeDetail(id);
    }

    /**
     * Exclude ingredients from a recipe and get updated total calories.
     *
     * Endpoint:
     * POST /api/recipes/{id}/exclude
     *
     * Body:
     * {
     *   "excludeIngredientIds": [11959, 1001]
     * }
     */
    @PostMapping("/{id}/exclude")
    public RecipeDetailResponse excludeIngredients(@PathVariable long id,
                                                   @Valid @RequestBody RecipeExcludeIngredientsRequest request) {
        return recipeService.excludeIngredients(id, request);
    }
}


