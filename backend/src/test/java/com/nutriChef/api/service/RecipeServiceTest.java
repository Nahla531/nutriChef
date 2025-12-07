package com.nutriChef.api.service;

import com.nutriChef.api.client.SpoonacularClient;
import com.nutriChef.api.dto.request.RecipeExcludeIngredientsRequest;
import com.nutriChef.api.dto.request.RecipeSearchRequest;
import com.nutriChef.api.dto.response.IngredientResponse;
import com.nutriChef.api.dto.response.RecipeBasicResponse;
import com.nutriChef.api.dto.response.RecipeDetailResponse;
import com.nutriChef.api.dto.response.RecipeSearchResponse;
import com.nutriChef.api.dto.spoonacular.SpoonacularIngredientNutrition;
import com.nutriChef.api.dto.spoonacular.SpoonacularNutrient;
import com.nutriChef.api.dto.spoonacular.SpoonacularNutrition;
import com.nutriChef.api.dto.spoonacular.SpoonacularRecipeInformation;
import com.nutriChef.api.dto.spoonacular.SpoonacularRecipeSearchResponse;
import com.nutriChef.api.dto.spoonacular.SpoonacularRecipeSearchResult;
import com.nutriChef.api.exception.RecipeNotFoundException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Collections;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
@DisplayName("RecipeService Unit Tests")
class RecipeServiceTest {

    @Mock
    private SpoonacularClient spoonacularClient;

    @Mock
    private CalorieService calorieService;

    @InjectMocks
    private RecipeService recipeService;

    @BeforeEach
    void setUp() {
    }

    @Test
    @DisplayName("Should search recipes and map to RecipeSearchResponse")
    void searchRecipes_whenValidRequest_shouldReturnMappedResponse() {
        RecipeSearchRequest request = new RecipeSearchRequest("pasta", null, 10, 0);
        
        SpoonacularRecipeSearchResponse externalResponse = new SpoonacularRecipeSearchResponse(
                List.of(
                        createSearchResult(1L, "Pasta Carbonara", 30, 500.0),
                        createSearchResult(2L, "Spaghetti", 20, 400.0)
                ),
                0,
                10,
                2
        );

        when(spoonacularClient.searchRecipes(request)).thenReturn(externalResponse);
        when(calorieService.extractCalories(any())).thenReturn(500.0, 400.0);

        RecipeSearchResponse result = recipeService.searchRecipes(request);

        assertThat(result).isNotNull();
        assertThat(result.results()).hasSize(2);
        assertThat(result.totalResults()).isEqualTo(2);
        assertThat(result.number()).isEqualTo(10);
        assertThat(result.offset()).isEqualTo(0);
        assertThat(result.results().get(0).title()).isEqualTo("Pasta Carbonara");
        assertThat(result.results().get(0).totalCalories()).isEqualTo(500.0);
    }

    @Test
    @DisplayName("Should handle null external response gracefully")
    void searchRecipes_whenNullResponse_shouldReturnEmptyResults() {
        RecipeSearchRequest request = new RecipeSearchRequest("pasta", null, null, null);
        when(spoonacularClient.searchRecipes(request)).thenReturn(null);

        RecipeSearchResponse result = recipeService.searchRecipes(request);

        assertThat(result).isNotNull();
        assertThat(result.results()).isEmpty();
        assertThat(result.totalResults()).isEqualTo(0);
    }

    @Test
    @DisplayName("Should handle null results list in external response")
    void searchRecipes_whenNullResults_shouldReturnEmptyResults() {
        RecipeSearchRequest request = new RecipeSearchRequest("pasta", null, null, null);
        SpoonacularRecipeSearchResponse externalResponse = new SpoonacularRecipeSearchResponse(
                null, null, null, null
        );
        when(spoonacularClient.searchRecipes(request)).thenReturn(externalResponse);

        RecipeSearchResponse result = recipeService.searchRecipes(request);

        assertThat(result).isNotNull();
        assertThat(result.results()).isEmpty();
    }

    @Test
    @DisplayName("Should get recipe detail successfully")
    void getRecipeDetail_whenRecipeExists_shouldReturnDetailResponse() {
        long recipeId = 123L;
        SpoonacularRecipeInformation external = createRecipeInformation(recipeId, "Test Recipe");
        
        List<IngredientResponse> ingredients = List.of(
                new IngredientResponse(1L, "Ingredient1", 100.0, "g", 200.0),
                new IngredientResponse(2L, "Ingredient2", 50.0, "g", 150.0)
        );

        when(spoonacularClient.getRecipeInformation(recipeId)).thenReturn(external);
        when(calorieService.toIngredientResponses(any())).thenReturn(ingredients);
        when(calorieService.calculateTotalCalories(ingredients)).thenReturn(350.0);

        RecipeDetailResponse result = recipeService.getRecipeDetail(recipeId);

        assertThat(result).isNotNull();
        assertThat(result.id()).isEqualTo(recipeId);
        assertThat(result.title()).isEqualTo("Test Recipe");
        assertThat(result.ingredients()).hasSize(2);
        assertThat(result.totalCalories()).isEqualTo(350.0);
    }

    @Test
    @DisplayName("Should throw RecipeNotFoundException when recipe not found")
    void getRecipeDetail_whenRecipeNotFound_shouldThrowException() {
        long recipeId = 999L;
        when(spoonacularClient.getRecipeInformation(recipeId)).thenReturn(null);

        assertThatThrownBy(() -> recipeService.getRecipeDetail(recipeId))
                .isInstanceOf(RecipeNotFoundException.class)
                .hasMessageContaining("999");
    }

    @Test
    @DisplayName("Should throw RecipeNotFoundException when recipe id is null")
    void getRecipeDetail_whenRecipeIdNull_shouldThrowException() {
        long recipeId = 999L;
        SpoonacularRecipeInformation external = new SpoonacularRecipeInformation(
                null,   // id
                "Title",
                null,   // image
                null,   // summary
                null,   // sourceUrl
                null,   // readyInMinutes
                null,   // servings
                null,   // instructions
                null    // nutrition
        );
        when(spoonacularClient.getRecipeInformation(recipeId)).thenReturn(external);

        assertThatThrownBy(() -> recipeService.getRecipeDetail(recipeId))
                .isInstanceOf(RecipeNotFoundException.class)
                .hasMessageContaining("999");
    }

    @Test
    @DisplayName("Should exclude ingredients and recalculate calories")
    void excludeIngredients_whenValidRequest_shouldExcludeAndRecalculate() {
        long recipeId = 123L;
        RecipeExcludeIngredientsRequest request = new RecipeExcludeIngredientsRequest(
                List.of(1L, 3L)
        );

        SpoonacularRecipeInformation external = createRecipeInformation(recipeId, "Test Recipe");
        
        List<IngredientResponse> allIngredients = List.of(
                new IngredientResponse(1L, "Ingredient1", 100.0, "g", 200.0),
                new IngredientResponse(2L, "Ingredient2", 50.0, "g", 150.0),
                new IngredientResponse(3L, "Ingredient3", 75.0, "g", 100.0)
        );

        when(spoonacularClient.getRecipeInformation(recipeId)).thenReturn(external);
        when(calorieService.toIngredientResponses(any())).thenReturn(allIngredients);
        when(calorieService.calculateTotalCalories(any())).thenReturn(150.0);

        RecipeDetailResponse result = recipeService.excludeIngredients(recipeId, request);

        assertThat(result).isNotNull();
        assertThat(result.id()).isEqualTo(recipeId);
        assertThat(result.ingredients()).hasSize(1);
        assertThat(result.ingredients().get(0).id()).isEqualTo(2L);
        assertThat(result.totalCalories()).isEqualTo(150.0);
    }

    @Test
    @DisplayName("Should handle exclude request with null ingredient IDs")
    void excludeIngredients_whenNullExcludeIds_shouldReturnAllIngredients() {
        long recipeId = 123L;
        RecipeExcludeIngredientsRequest request = new RecipeExcludeIngredientsRequest(null);

        SpoonacularRecipeInformation external = createRecipeInformation(recipeId, "Test Recipe");
        List<IngredientResponse> allIngredients = List.of(
                new IngredientResponse(1L, "Ingredient1", 100.0, "g", 200.0)
        );

        when(spoonacularClient.getRecipeInformation(recipeId)).thenReturn(external);
        when(calorieService.toIngredientResponses(any())).thenReturn(allIngredients);
        when(calorieService.calculateTotalCalories(any())).thenReturn(200.0);

        RecipeDetailResponse result = recipeService.excludeIngredients(recipeId, request);

        assertThat(result).isNotNull();
        assertThat(result.ingredients()).hasSize(1);
    }

    @Test
    @DisplayName("Should exclude ingredients with null IDs")
    void excludeIngredients_whenIngredientHasNullId_shouldNotExclude() {
        long recipeId = 123L;
        RecipeExcludeIngredientsRequest request = new RecipeExcludeIngredientsRequest(
                List.of(1L)
        );

        SpoonacularRecipeInformation external = createRecipeInformation(recipeId, "Test Recipe");
        List<IngredientResponse> allIngredients = List.of(
                new IngredientResponse(null, "Ingredient1", 100.0, "g", 200.0),
                new IngredientResponse(1L, "Ingredient2", 50.0, "g", 150.0)
        );

        when(spoonacularClient.getRecipeInformation(recipeId)).thenReturn(external);
        when(calorieService.toIngredientResponses(any())).thenReturn(allIngredients);
        when(calorieService.calculateTotalCalories(any())).thenReturn(200.0);

        RecipeDetailResponse result = recipeService.excludeIngredients(recipeId, request);

        assertThat(result).isNotNull();
        assertThat(result.ingredients()).hasSize(1);
        assertThat(result.ingredients().get(0).id()).isNull();
    }

    @Test
    @DisplayName("Should throw RecipeNotFoundException when recipe not found for exclude")
    void excludeIngredients_whenRecipeNotFound_shouldThrowException() {
        long recipeId = 999L;
        RecipeExcludeIngredientsRequest request = new RecipeExcludeIngredientsRequest(
                List.of(1L)
        );
        when(spoonacularClient.getRecipeInformation(recipeId)).thenReturn(null);

        assertThatThrownBy(() -> recipeService.excludeIngredients(recipeId, request))
                .isInstanceOf(RecipeNotFoundException.class);
    }

    @Test
    @DisplayName("Should handle empty exclude list")
    void excludeIngredients_whenEmptyExcludeList_shouldReturnAllIngredients() {
        long recipeId = 123L;
        RecipeExcludeIngredientsRequest request = new RecipeExcludeIngredientsRequest(
                Collections.emptyList()
        );

        SpoonacularRecipeInformation external = createRecipeInformation(recipeId, "Test Recipe");
        List<IngredientResponse> allIngredients = List.of(
                new IngredientResponse(1L, "Ingredient1", 100.0, "g", 200.0)
        );

        when(spoonacularClient.getRecipeInformation(recipeId)).thenReturn(external);
        when(calorieService.toIngredientResponses(any())).thenReturn(allIngredients);
        when(calorieService.calculateTotalCalories(any())).thenReturn(200.0);

        RecipeDetailResponse result = recipeService.excludeIngredients(recipeId, request);

        assertThat(result).isNotNull();
        assertThat(result.ingredients()).hasSize(1);
    }

    private SpoonacularRecipeSearchResult createSearchResult(Long id, String title, Integer readyInMinutes, Double calories) {
        SpoonacularNutrition nutrition = new SpoonacularNutrition(
                List.of(new SpoonacularNutrient("Calories", calories, "kcal")),
                null
        );
        return new SpoonacularRecipeSearchResult(id, title, "image.jpg", readyInMinutes, nutrition);
    }

    private SpoonacularRecipeInformation createRecipeInformation(Long id, String title) {
        SpoonacularIngredientNutrition ingredient1 = new SpoonacularIngredientNutrition(
                1L, "Ingredient1", 100.0, "g",
                List.of(new SpoonacularNutrient("Calories", 200.0, "kcal"))
        );
        SpoonacularIngredientNutrition ingredient2 = new SpoonacularIngredientNutrition(
                2L, "Ingredient2", 50.0, "g",
                List.of(new SpoonacularNutrient("Calories", 150.0, "kcal"))
        );

        SpoonacularNutrition nutrition = new SpoonacularNutrition(
                List.of(new SpoonacularNutrient("Calories", 350.0, "kcal")),
                List.of(ingredient1, ingredient2)
        );

        return new SpoonacularRecipeInformation(
                id, title, "image.jpg", "Summary", "source.com",
                30, 4, "Instructions", nutrition
        );
    }
}

