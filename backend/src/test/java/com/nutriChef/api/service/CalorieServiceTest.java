package com.nutriChef.api.service;

import com.nutriChef.api.dto.response.IngredientResponse;
import com.nutriChef.api.dto.spoonacular.SpoonacularIngredientNutrition;
import com.nutriChef.api.dto.spoonacular.SpoonacularNutrient;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.util.Collections;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@DisplayName("CalorieService Unit Tests")
class CalorieServiceTest {

    private CalorieService calorieService;

    @BeforeEach
    void setUp() {
        calorieService = new CalorieService();
    }

    @Test
    @DisplayName("Should extract calories from nutrient list when calories exist")
    void extractCalories_whenCaloriesExist_shouldReturnCalories() {
        List<SpoonacularNutrient> nutrients = List.of(
                new SpoonacularNutrient("Protein", 20.0, "g"),
                new SpoonacularNutrient("Calories", 250.5, "kcal"),
                new SpoonacularNutrient("Fat", 10.0, "g")
        );

        Double result = calorieService.extractCalories(nutrients);

        assertThat(result).isEqualTo(250.5);
    }

    @Test
    @DisplayName("Should extract calories case-insensitively")
    void extractCalories_whenCaloriesCaseInsensitive_shouldReturnCalories() {
        List<SpoonacularNutrient> nutrients = List.of(
                new SpoonacularNutrient("calories", 300.0, "kcal"),
                new SpoonacularNutrient("CALORIES", 400.0, "kcal")
        );

        Double result = calorieService.extractCalories(nutrients);

        assertThat(result).isEqualTo(300.0);
    }

    @Test
    @DisplayName("Should return null when calories not found")
    void extractCalories_whenCaloriesNotFound_shouldReturnNull() {
        List<SpoonacularNutrient> nutrients = List.of(
                new SpoonacularNutrient("Protein", 20.0, "g"),
                new SpoonacularNutrient("Fat", 10.0, "g")
        );

        Double result = calorieService.extractCalories(nutrients);

        assertThat(result).isNull();
    }

    @Test
    @DisplayName("Should return null when nutrient list is null")
    void extractCalories_whenNutrientsNull_shouldReturnNull() {
        Double result = calorieService.extractCalories(null);

        assertThat(result).isNull();
    }

    @Test
    @DisplayName("Should return null when nutrient list is empty")
    void extractCalories_whenNutrientsEmpty_shouldReturnNull() {
        Double result = calorieService.extractCalories(Collections.emptyList());

        assertThat(result).isNull();
    }

    @Test
    @DisplayName("Should return null when calories amount is null")
    void extractCalories_whenCaloriesAmountNull_shouldReturnNull() {
        List<SpoonacularNutrient> nutrients = List.of(
                new SpoonacularNutrient("Calories", null, "kcal")
        );

        Double result = calorieService.extractCalories(nutrients);

        assertThat(result).isNull();
    }

    @Test
    @DisplayName("Should return null when calories amount is NaN")
    void extractCalories_whenCaloriesNaN_shouldReturnNull() {
        List<SpoonacularNutrient> nutrients = List.of(
                new SpoonacularNutrient("Calories", Double.NaN, "kcal")
        );

        Double result = calorieService.extractCalories(nutrients);

        assertThat(result).isNull();
    }

    @Test
    @DisplayName("Should return null when calories amount is Infinity")
    void extractCalories_whenCaloriesInfinity_shouldReturnNull() {
        List<SpoonacularNutrient> nutrients = List.of(
                new SpoonacularNutrient("Calories", Double.POSITIVE_INFINITY, "kcal")
        );

        Double result = calorieService.extractCalories(nutrients);

        assertThat(result).isNull();
    }

    @Test
    @DisplayName("Should return empty list when ingredient nutritions is null")
    void toIngredientResponses_whenNull_shouldReturnEmptyList() {
        List<IngredientResponse> result = calorieService.toIngredientResponses(null);

        assertThat(result).isEmpty();
    }

    @Test
    @DisplayName("Should return empty list when ingredient nutritions is empty")
    void toIngredientResponses_whenEmpty_shouldReturnEmptyList() {
        List<IngredientResponse> result = calorieService.toIngredientResponses(Collections.emptyList());

        assertThat(result).isEmpty();
    }

    @Test
    @DisplayName("Should map ingredient nutritions to ingredient responses")
    void toIngredientResponses_whenValidData_shouldMapCorrectly() {
        List<SpoonacularIngredientNutrition> ingredientNutritions = List.of(
                new SpoonacularIngredientNutrition(
                        1L,
                        "Chicken",
                        200.0,
                        "g",
                        List.of(new SpoonacularNutrient("Calories", 330.0, "kcal"))
                ),
                new SpoonacularIngredientNutrition(
                        2L,
                        "Rice",
                        100.0,
                        "g",
                        List.of(new SpoonacularNutrient("Calories", 130.0, "kcal"))
                )
        );

        List<IngredientResponse> result = calorieService.toIngredientResponses(ingredientNutritions);

        assertThat(result).hasSize(2);
        assertThat(result.get(0)).isEqualTo(new IngredientResponse(1L, "Chicken", 200.0, "g", 330.0));
        assertThat(result.get(1)).isEqualTo(new IngredientResponse(2L, "Rice", 100.0, "g", 130.0));
    }

    @Test
    @DisplayName("Should map ingredient with null calories when nutrients missing")
    void toIngredientResponses_whenNutrientsMissing_shouldMapWithNullCalories() {
        List<SpoonacularIngredientNutrition> ingredientNutritions = List.of(
                new SpoonacularIngredientNutrition(1L, "Salt", 5.0, "g", null)
        );

        List<IngredientResponse> result = calorieService.toIngredientResponses(ingredientNutritions);

        assertThat(result).hasSize(1);
        assertThat(result.get(0).calories()).isNull();
        assertThat(result.get(0).id()).isEqualTo(1L);
        assertThat(result.get(0).name()).isEqualTo("Salt");
    }

    @Test
    @DisplayName("Should calculate total calories from valid ingredients")
    void calculateTotalCalories_whenValidIngredients_shouldSumCalories() {
        List<IngredientResponse> ingredients = List.of(
                new IngredientResponse(1L, "Chicken", 200.0, "g", 330.0),
                new IngredientResponse(2L, "Rice", 100.0, "g", 130.0),
                new IngredientResponse(3L, "Vegetables", 50.0, "g", 25.0)
        );

        Double result = calorieService.calculateTotalCalories(ingredients);

        assertThat(result).isEqualTo(485.0);
    }

    @Test
    @DisplayName("Should return 0.0 when ingredients list is null")
    void calculateTotalCalories_whenNull_shouldReturnZero() {
        Double result = calorieService.calculateTotalCalories(null);

        assertThat(result).isEqualTo(0.0);
    }

    @Test
    @DisplayName("Should return 0.0 when ingredients list is empty")
    void calculateTotalCalories_whenEmpty_shouldReturnZero() {
        Double result = calorieService.calculateTotalCalories(Collections.emptyList());

        assertThat(result).isEqualTo(0.0);
    }

    @Test
    @DisplayName("Should ignore null calories when calculating total")
    void calculateTotalCalories_whenSomeNullCalories_shouldIgnoreNulls() {
        List<IngredientResponse> ingredients = List.of(
                new IngredientResponse(1L, "Chicken", 200.0, "g", 330.0),
                new IngredientResponse(2L, "Salt", 5.0, "g", null),
                new IngredientResponse(3L, "Rice", 100.0, "g", 130.0)
        );

        Double result = calorieService.calculateTotalCalories(ingredients);

        assertThat(result).isEqualTo(460.0);
    }

    @Test
    @DisplayName("Should ignore NaN calories when calculating total")
    void calculateTotalCalories_whenSomeNaNCalories_shouldIgnoreNaN() {
        List<IngredientResponse> ingredients = List.of(
                new IngredientResponse(1L, "Chicken", 200.0, "g", 330.0),
                new IngredientResponse(2L, "Invalid", 10.0, "g", Double.NaN),
                new IngredientResponse(3L, "Rice", 100.0, "g", 130.0)
        );

        Double result = calorieService.calculateTotalCalories(ingredients);

        assertThat(result).isEqualTo(460.0);
    }

    @Test
    @DisplayName("Should ignore Infinity calories when calculating total")
    void calculateTotalCalories_whenSomeInfinityCalories_shouldIgnoreInfinity() {
        List<IngredientResponse> ingredients = List.of(
                new IngredientResponse(1L, "Chicken", 200.0, "g", 330.0),
                new IngredientResponse(2L, "Invalid", 10.0, "g", Double.POSITIVE_INFINITY),
                new IngredientResponse(3L, "Rice", 100.0, "g", 130.0)
        );

        Double result = calorieService.calculateTotalCalories(ingredients);

        assertThat(result).isEqualTo(460.0);
    }

    @Test
    @DisplayName("Should handle all null calories")
    void calculateTotalCalories_whenAllNullCalories_shouldReturnZero() {
        List<IngredientResponse> ingredients = List.of(
                new IngredientResponse(1L, "Ingredient1", 10.0, "g", null),
                new IngredientResponse(2L, "Ingredient2", 20.0, "g", null)
        );

        Double result = calorieService.calculateTotalCalories(ingredients);

        assertThat(result).isEqualTo(0.0);
    }
}

