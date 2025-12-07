package com.nutriChef.api.controller;

import com.nutriChef.api.dto.request.RecipeSearchRequest;
import com.nutriChef.api.dto.response.IngredientResponse;
import com.nutriChef.api.dto.response.RecipeDetailResponse;
import com.nutriChef.api.dto.response.RecipeSearchResponse;
import com.nutriChef.api.exception.RecipeNotFoundException;
import com.nutriChef.api.service.RecipeService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@ExtendWith(MockitoExtension.class)
@DisplayName("RecipeController Integration Tests")
class RecipeControllerTest {

    private MockMvc mockMvc;

    @Mock
    private RecipeService recipeService;

    @BeforeEach
    void setUp() {
        RecipeController controller = new RecipeController(recipeService);
        mockMvc = MockMvcBuilders.standaloneSetup(controller)
                .setControllerAdvice(new com.nutriChef.api.exception.GlobalExceptionHandler())
                .build();
    }

    @Test
    @DisplayName("GET /api/recipes/search should return 200 with valid request")
    void searchRecipes_whenValidRequest_shouldReturn200() throws Exception {
        RecipeSearchResponse response = new RecipeSearchResponse(
                List.of(),
                0,
                10,
                0
        );
        when(recipeService.searchRecipes(any(RecipeSearchRequest.class))).thenReturn(response);

        mockMvc.perform(get("/api/recipes/search")
                        .param("query", "pasta")
                        .param("number", "10")
                        .param("offset", "0"))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.results").exists())
                .andExpect(jsonPath("$.totalResults").value(0));
    }

    @Test
    @DisplayName("GET /api/recipes/search should return 400 when query is blank")
    void searchRecipes_whenQueryBlank_shouldReturn400() throws Exception {
        mockMvc.perform(get("/api/recipes/search")
                        .param("query", "")
                        .param("number", "10"))
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("GET /api/recipes/search should return 400 when query is missing")
    void searchRecipes_whenQueryMissing_shouldReturn400() throws Exception {
        mockMvc.perform(get("/api/recipes/search")
                        .param("number", "10"))
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("GET /api/recipes/search should return 400 when number exceeds max")
    void searchRecipes_whenNumberExceedsMax_shouldReturn400() throws Exception {
        mockMvc.perform(get("/api/recipes/search")
                        .param("query", "pasta")
                        .param("number", "101"))
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("GET /api/recipes/search should return 400 when number is below min")
    void searchRecipes_whenNumberBelowMin_shouldReturn400() throws Exception {
        mockMvc.perform(get("/api/recipes/search")
                        .param("query", "pasta")
                        .param("number", "0"))
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("GET /api/recipes/search should return 400 when offset is negative")
    void searchRecipes_whenOffsetNegative_shouldReturn400() throws Exception {
        mockMvc.perform(get("/api/recipes/search")
                        .param("query", "pasta")
                        .param("offset", "-1"))
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("GET /api/recipes/search should handle excludeIngredients parameter")
    void searchRecipes_whenExcludeIngredients_shouldReturn200() throws Exception {
        RecipeSearchResponse response = new RecipeSearchResponse(
                List.of(),
                0,
                10,
                0
        );
        when(recipeService.searchRecipes(any(RecipeSearchRequest.class))).thenReturn(response);

        mockMvc.perform(get("/api/recipes/search")
                        .param("query", "pasta")
                        .param("excludeIngredients", "cheese", "tomato"))
                .andExpect(status().isOk());
    }

    @Test
    @DisplayName("GET /api/recipes/{id} should return 200 when recipe exists")
    void getRecipeDetail_whenRecipeExists_shouldReturn200() throws Exception {
        long recipeId = 123L;
        RecipeDetailResponse response = new RecipeDetailResponse(
                recipeId,
                "Test Recipe",
                "image.jpg",
                "Summary",
                "source.com",
                30,
                4,
                500.0,
                List.of(),
                "Instructions"
        );
        when(recipeService.getRecipeDetail(recipeId)).thenReturn(response);

        mockMvc.perform(get("/api/recipes/{id}", recipeId))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.id").value(recipeId))
                .andExpect(jsonPath("$.title").value("Test Recipe"))
                .andExpect(jsonPath("$.totalCalories").value(500.0));
    }

    @Test
    @DisplayName("GET /api/recipes/{id} should return 404 when recipe not found")
    void getRecipeDetail_whenRecipeNotFound_shouldReturn404() throws Exception {
        long recipeId = 999L;
        when(recipeService.getRecipeDetail(recipeId))
                .thenThrow(new RecipeNotFoundException(recipeId));

        mockMvc.perform(get("/api/recipes/{id}", recipeId))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404))
                .andExpect(jsonPath("$.message").exists());
    }

    @Test
    @DisplayName("POST /api/recipes/{id}/exclude should return 200 with valid request")
    void excludeIngredients_whenValidRequest_shouldReturn200() throws Exception {
        long recipeId = 123L;
        RecipeDetailResponse response = new RecipeDetailResponse(
                recipeId,
                "Test Recipe",
                "image.jpg",
                "Summary",
                "source.com",
                30,
                4,
                300.0,
                List.of(new IngredientResponse(3L, "Ingredient3", 50.0, "g", 300.0)),
                "Instructions"
        );
        when(recipeService.excludeIngredients(anyLong(), any()))
                .thenReturn(response);

        mockMvc.perform(post("/api/recipes/{id}/exclude", recipeId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"excludeIngredientIds\":[1,2]}"))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.id").value(recipeId))
                .andExpect(jsonPath("$.totalCalories").value(300.0))
                .andExpect(jsonPath("$.ingredients").isArray())
                .andExpect(jsonPath("$.ingredients.length()").value(1));
    }

    @Test
    @DisplayName("POST /api/recipes/{id}/exclude should return 400 when excludeIngredientIds is empty")
    void excludeIngredients_whenEmptyList_shouldReturn400() throws Exception {
        long recipeId = 123L;

        mockMvc.perform(post("/api/recipes/{id}/exclude", recipeId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"excludeIngredientIds\":[]}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("POST /api/recipes/{id}/exclude should return 400 when excludeIngredientIds is missing")
    void excludeIngredients_whenMissingField_shouldReturn400() throws Exception {
        long recipeId = 123L;
        String invalidJson = "{}";

        mockMvc.perform(post("/api/recipes/{id}/exclude", recipeId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalidJson))
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("POST /api/recipes/{id}/exclude should return 400 when excludeIngredientIds contains null")
    void excludeIngredients_whenContainsNull_shouldReturn400() throws Exception {
        long recipeId = 123L;
        String invalidJson = "{\"excludeIngredientIds\": [1, null, 2]}";

        mockMvc.perform(post("/api/recipes/{id}/exclude", recipeId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalidJson))
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("POST /api/recipes/{id}/exclude should return 404 when recipe not found")
    void excludeIngredients_whenRecipeNotFound_shouldReturn404() throws Exception {
        long recipeId = 999L;
        when(recipeService.excludeIngredients(anyLong(), any()))
                .thenThrow(new RecipeNotFoundException(recipeId));

        mockMvc.perform(post("/api/recipes/{id}/exclude", recipeId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"excludeIngredientIds\":[1]}"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404));
    }

    @Test
    @DisplayName("POST /api/recipes/{id}/exclude should return 400 when invalid JSON")
    void excludeIngredients_whenInvalidJson_shouldReturn400() throws Exception {
        long recipeId = 123L;
        String invalidJson = "{invalid json}";

        mockMvc.perform(post("/api/recipes/{id}/exclude", recipeId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalidJson))
                .andExpect(status().isBadRequest());
    }
}
