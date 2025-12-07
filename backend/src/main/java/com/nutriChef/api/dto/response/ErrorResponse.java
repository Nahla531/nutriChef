package com.nutriChef.api.dto.response;

/**
 * Simple error response for API errors.
 */
public record ErrorResponse(
        int status,
        String message
) {}

