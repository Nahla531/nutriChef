package com.nutriChef.api.exception;

import com.nutriChef.api.dto.response.ErrorResponse;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.BindingResult;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestClientException;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

@DisplayName("GlobalExceptionHandler Unit Tests")
class GlobalExceptionHandlerTest {

    private GlobalExceptionHandler exceptionHandler;

    @BeforeEach
    void setUp() {
        exceptionHandler = new GlobalExceptionHandler();
    }

    @Test
    @DisplayName("Should handle validation exception with field errors")
    void handleValidationException_whenFieldErrors_shouldReturnBadRequest() {
        BindingResult bindingResult = mock(BindingResult.class);
        MethodArgumentNotValidException ex = mock(MethodArgumentNotValidException.class);
        
        FieldError fieldError1 = new FieldError("request", "query", "must not be blank");
        FieldError fieldError2 = new FieldError("request", "number", "must be between 1 and 100");
        
        when(ex.getBindingResult()).thenReturn(bindingResult);
        when(bindingResult.getAllErrors()).thenReturn(List.of(fieldError1, fieldError2));

        ResponseEntity<ErrorResponse> response = exceptionHandler.handleValidationException(ex);

        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.BAD_REQUEST);
        assertThat(response.getBody()).isNotNull();
        assertThat(response.getBody().status()).isEqualTo(400);
        assertThat(response.getBody().message()).contains("Validation failed");
        assertThat(response.getBody().message()).contains("query: must not be blank");
        assertThat(response.getBody().message()).contains("number: must be between 1 and 100");
    }

    @Test
    @DisplayName("Should handle RecipeNotFoundException")
    void handleRecipeNotFound_whenException_shouldReturnNotFound() {
        RecipeNotFoundException ex = new RecipeNotFoundException(123L);

        ResponseEntity<ErrorResponse> response = exceptionHandler.handleRecipeNotFound(ex);

        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.NOT_FOUND);
        assertThat(response.getBody()).isNotNull();
        assertThat(response.getBody().status()).isEqualTo(404);
        assertThat(response.getBody().message()).contains("123");
    }

    @Test
    @DisplayName("Should handle HttpClientErrorException with 404 status")
    void handleHttpClientError_when404_shouldReturn404() {
        HttpClientErrorException ex = new HttpClientErrorException(HttpStatus.NOT_FOUND, "Not Found");

        ResponseEntity<ErrorResponse> response = exceptionHandler.handleHttpClientError(ex);

        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.NOT_FOUND);
        assertThat(response.getBody()).isNotNull();
        assertThat(response.getBody().status()).isEqualTo(404);
        assertThat(response.getBody().message()).contains("External API error");
    }

    @Test
    @DisplayName("Should handle HttpClientErrorException with 400 status")
    void handleHttpClientError_when400_shouldReturn400() {
        HttpClientErrorException ex = new HttpClientErrorException(HttpStatus.BAD_REQUEST, "Bad Request");

        ResponseEntity<ErrorResponse> response = exceptionHandler.handleHttpClientError(ex);

        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.BAD_REQUEST);
        assertThat(response.getBody()).isNotNull();
        assertThat(response.getBody().status()).isEqualTo(400);
    }

    @Test
    @DisplayName("Should handle HttpClientErrorException with unknown status code")
    void handleHttpClientError_whenUnknownStatus_shouldReturnBadGateway() {
        HttpClientErrorException ex = mock(HttpClientErrorException.class);
        when(ex.getStatusCode()).thenReturn(org.springframework.http.HttpStatusCode.valueOf(499));
        when(ex.getMessage()).thenReturn("Unknown error");

        ResponseEntity<ErrorResponse> response = exceptionHandler.handleHttpClientError(ex);

        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.BAD_GATEWAY);
        assertThat(response.getBody()).isNotNull();
        assertThat(response.getBody().status()).isEqualTo(502);
    }

    @Test
    @DisplayName("Should handle RestClientException")
    void handleRestClientException_whenException_shouldReturnBadGateway() {
        RestClientException ex = new RestClientException("Connection timeout");

        ResponseEntity<ErrorResponse> response = exceptionHandler.handleRestClientException(ex);

        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.BAD_GATEWAY);
        assertThat(response.getBody()).isNotNull();
        assertThat(response.getBody().status()).isEqualTo(502);
        assertThat(response.getBody().message()).contains("Failed to connect to recipe service");
    }

    @Test
    @DisplayName("Should handle generic Exception")
    void handleGenericException_whenException_shouldReturnInternalServerError() {
        Exception ex = new RuntimeException("Unexpected error occurred");

        ResponseEntity<ErrorResponse> response = exceptionHandler.handleGenericException(ex);

        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.INTERNAL_SERVER_ERROR);
        assertThat(response.getBody()).isNotNull();
        assertThat(response.getBody().status()).isEqualTo(500);
        assertThat(response.getBody().message()).contains("An unexpected error occurred");
    }

    @Test
    @DisplayName("Should handle NullPointerException as generic exception")
    void handleGenericException_whenNullPointer_shouldReturnInternalServerError() {
        NullPointerException ex = new NullPointerException("Null value");

        ResponseEntity<ErrorResponse> response = exceptionHandler.handleGenericException(ex);

        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.INTERNAL_SERVER_ERROR);
        assertThat(response.getBody()).isNotNull();
        assertThat(response.getBody().status()).isEqualTo(500);
    }

    @Test
    @DisplayName("Should handle validation exception with single field error")
    void handleValidationException_whenSingleFieldError_shouldReturnBadRequest() {
        BindingResult bindingResult = mock(BindingResult.class);
        MethodArgumentNotValidException ex = mock(MethodArgumentNotValidException.class);
        
        FieldError fieldError = new FieldError("request", "query", "must not be blank");
        
        when(ex.getBindingResult()).thenReturn(bindingResult);
        when(bindingResult.getAllErrors()).thenReturn(List.of(fieldError));

        ResponseEntity<ErrorResponse> response = exceptionHandler.handleValidationException(ex);

        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.BAD_REQUEST);
        assertThat(response.getBody()).isNotNull();
        assertThat(response.getBody().message()).isEqualTo("Validation failed: query: must not be blank");
    }
}

