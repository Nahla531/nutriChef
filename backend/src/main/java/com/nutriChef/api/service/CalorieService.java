package com.nutriChef.api.service;

import com.nutriChef.api.dto.response.IngredientResponse;
import com.nutriChef.api.dto.spoonacular.SpoonacularIngredientNutrition;
import com.nutriChef.api.dto.spoonacular.SpoonacularNutrient;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;
import java.util.Objects;

/**
 * Service responsible for calorie-related operations:
 * - extracting calories from Spoonacular nutrient lists
 * - mapping per-ingredient nutrition to IngredientResponse with calories
 * - calculating total calories for a list of ingredients
 */
@Service
public class CalorieService {

    private static final String CALORIES_NAME = "Calories";

    /**
     * Extract calories from a list of Spoonacular nutrients.
     *
     * @param nutrients list of nutrients from Spoonacular
     * @return calories amount if found and finite, otherwise null
     */
    public Double extractCalories(List<SpoonacularNutrient> nutrients) {
        if (nutrients == null) {
            return null;
        }
        return nutrients.stream()
                .filter(nutrient -> CALORIES_NAME.equalsIgnoreCase(nutrient.name()))
                .findFirst()
                .map(SpoonacularNutrient::amount)
                // Guard against NaN / Infinity coming from the external API
                .filter(amount -> amount != null && Double.isFinite(amount))
                .orElse(null);
    }

    /**
     * Map Spoonacular per-ingredient nutrition entries to NutriChef IngredientResponse list.
     */
    public List<IngredientResponse> toIngredientResponses(List<SpoonacularIngredientNutrition> ingredientNutritions) {
        if (ingredientNutritions == null || ingredientNutritions.isEmpty()) {
            return Collections.emptyList();
        }

        return ingredientNutritions.stream()
                .map(this::toIngredientResponse)
                .toList();
    }

    /**
     * Map a single Spoonacular ingredient nutrition entry to IngredientResponse.
     */
    public IngredientResponse toIngredientResponse(SpoonacularIngredientNutrition ingredientNutrition) {
        Double calories = ingredientNutrition.nutrients() != null
                ? extractCalories(ingredientNutrition.nutrients())
                : null;

        return new IngredientResponse(
                ingredientNutrition.id(),
                ingredientNutrition.name(),
                ingredientNutrition.amount(),
                ingredientNutrition.unit(),
                calories
        );
    }

    /**
     * Calculate total calories from a list of IngredientResponse.
     *
     * @param ingredients list of ingredients with per-ingredient calories
     * @return sum of calories (0.0 if list is empty or no valid values)
     */
    public Double calculateTotalCalories(List<IngredientResponse> ingredients) {
        if (ingredients == null || ingredients.isEmpty()) {
            return 0.0;
        }
        return ingredients.stream()
                .map(IngredientResponse::calories)
                .filter(Objects::nonNull)
                // Ignore NaN / Infinity values defensively
                .filter(Double::isFinite)
                .mapToDouble(Double::doubleValue)
                .sum();
    }
}


