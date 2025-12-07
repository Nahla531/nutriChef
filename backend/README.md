## Backend Overview

NutriChef backend is a **Java 21 + Spring Boot 4.0.0** service that:

- Integrates with the **Spoonacular** API.
- Exposes a small REST API for recipe search, recipe detail, and ingredient exclusion with calorie recalculation.
- Normalizes Spoonacular responses into clean DTOs consumed by the frontend.

## Tech Stack

- Java 21
- Spring Boot 4.0.0 (Spring MVC, validation)
- Maven
- REST client (`RestClient`)
- JUnit 5 + Mockito + Spring Boot Test

## How to Run (Locally)

From the repo root:

```bash
cd backend

# Run tests
mvn test

# Start the application
mvn spring-boot:run
```

The API will be available at `http://localhost:8080`.

## Configuration

Primary configuration is in `src/main/resources/application.properties`:

```properties
spoonacular.api.key=${SPOONACULAR_API_KEY}
spoonacular.api.base-url=https://api.spoonacular.com
spring.web.cors.allowed-origins=http://localhost:5173
```

You typically provide `SPOONACULAR_API_KEY` via:

- Root `.env` (when using Docker Compose), or
- Your shell environment when running locally:

```bash
export SPOONACULAR_API_KEY=your-real-api-key
cd backend && mvn spring-boot:run
```

## API Endpoints

- `GET /api/recipes/search`
  - Query params:
    - `query` (required) – search term.
    - `excludeIngredients` (optional, CSV) – ingredients to exclude.
    - `number` (optional) – page size.
    - `offset` (optional) – pagination offset.
- `GET /api/recipes/{id}`
  - Returns full recipe details with ingredient list and calories.
- `POST /api/recipes/{id}/exclude`
  - Request body:
    ```json
    { "excludeIngredientIds": [11959, 1001] }
    ```
  - Returns updated recipe details with calories after exclusions.

## Testing

```bash
cd backend
mvn test
```

Coverage includes:

- `CalorieService` and `RecipeService` unit tests.
- `GlobalExceptionHandler` unit tests.
- `RecipeController` tests via `MockMvc` (standalone setup).

## Docker

The backend is built as a multi‑stage Docker image via `backend/Dockerfile`.  
From the repo root:

```bash
docker compose build backend
docker compose up backend
```

In most cases you will use the full stack:

```bash
docker compose up --build
```

which starts both backend (`:8080`) and frontend (`:5173`).


