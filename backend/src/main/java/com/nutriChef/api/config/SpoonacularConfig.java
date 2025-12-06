package com.nutriChef.api.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "spoonacular.api")
public record SpoonacularConfig(
        String baseUrl,
        String key
) { }
