## Project Overview

NutriChef is a **full-stack recipe search and nutrition assistant**.  
It lets you search recipes, inspect nutrition, and exclude ingredients while keeping calories in sync.

## Main Features

- **Recipe search** with pagination and ingredient exclusion.
- **Detailed nutrition view** with per-ingredient calories and totals.
- **Ingredient exclusion flow** that recalculates calories on the fly.
- **Robust error handling** end‑to‑end (backend `GlobalExceptionHandler`, frontend error boundaries).
- **Full test suite**:
  - Backend: JUnit 5 + Spring Boot test + Mockito.
  - Frontend: Jest + React Testing Library + snapshots.

## Full‑Stack Tech

- **Backend**
  - Java 21
  - Spring Boot 4.0.0 (Spring MVC, validation)
  - Spoonacular REST API integration
  - Maven build + multi‑stage Docker image

- **Frontend**
  - React 19 + TypeScript + Vite
  - Redux Toolkit + RTK Query
  - React Router v7
  - Tailwind CSS
  - Jest + React Testing Library

## 🚀 Quick Start (Full Stack)

### Option 1: Docker Compose (Recommended)

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd nutriChef

# 2. Copy environment file and add your API key
cp .env.example .env
# Edit .env and add your Spoonacular API key (SPOONACULAR_API_KEY)

# 3. Build & start full stack (backend + frontend)
make docker-up

# Access the application
# Frontend: http://localhost:5173
# Backend:  http://localhost:8080
```

### Option 2: Local Development

**Prerequisites:**
- Node.js **20.18.0+**
- Yarn **4.12.0+**
- Java **21+**
- Maven **3.9+**

```bash
# 1. Install dependencies
make setup

# 2. Copy environment file
cp .env.example .env
# Add your Spoonacular API key
# Make sure the backend sees SPOONACULAR_API_KEY when running locally:
# Either export it manually:
export SPOONACULAR_API_KEY=your_real_key_here

# Or load it from .env:
set -a
. ./.env
set +a
# 3. Start services
make start

# Or start individually
make backend-run   # Backend on http://localhost:8080
make frontend-run  # Frontend on http://localhost:5173
```

## 📋 Available Commands

```bash
make help          # Show all commands
make setup         # Initial project setup
make start         # Start both services
make stop          # Stop all services
make test          # Run all tests
make build         # Production build
make docker-build  # Build Docker images
make docker-up     # Start with Docker
make docker-down   # Stop Docker services
make docker-logs   # View Docker container logs
```

## 🧪 Testing

```bash
# Run all tests (backend + frontend)
make test

# Backend only
cd backend && mvn test

# Frontend only
cd frontend && yarn test
cd frontend && yarn test:watch    # Watch mode
cd frontend && yarn test:coverage # Coverage report
```

## 🛠️ Backend API Overview

Key REST endpoints exposed by the backend:

- `GET /api/recipes/search?query={query}&excludeIngredients={csv}&number={n}&offset={offset}`
- `GET /api/recipes/{id}`
- `POST /api/recipes/{id}/exclude`
  - Body: `{ "excludeIngredientIds": [11959, 1001, ...] }`

See `backend/README.md` for full backend details.

## 🖥️ Frontend Overview

- Vite dev server on `http://localhost:5173`.
- Talks to backend via `VITE_API_BASE_URL` (default `http://localhost:8080`).
- React Router for routing; feature‑based folder structure under `frontend/src/features`.

See `frontend/README.md` for component and testing details.

## 🐳 Docker Details

**Backend Image:** Multi-stage build with Maven + OpenJDK 21 (Alpine)
**Frontend Image:** Node 20.18.0 with Yarn 4.12.0

**Services:**
- Backend exposed on port `8080`
- Frontend exposed on port `5173`
- Hot reload enabled for frontend development

## 🔧 Configuration

### Backend (`backend/src/main/resources/application.properties`)
```properties
spoonacular.api.key=${SPOONACULAR_API_KEY}
spoonacular.api.base-url=https://api.spoonacular.com
spring.web.cors.allowed-origins=http://localhost:5173
```

### Frontend (`frontend/vite.config.ts`)
```typescript
server: {
  proxy: {
    '/api': 'http://localhost:8080'
  }
}
```

## 📦 Project Structure

```
nutriChef/
├── backend/              # Spring Boot backend
│   ├── src/main/java/
│   │   └── com/nutriChef/api/
│   │       ├── client/       # Spoonacular client
│   │       ├── controller/   # REST controllers
│   │       ├── dto/          # Request/Response DTOs
│   │       ├── service/      # Business logic
│   │       └── exception/    # Error handling
│   ├── Dockerfile
│   └── pom.xml
├── frontend/             # React frontend
│   ├── src/
│   │   ├── app/          # Store, routes
│   │   ├── features/     # Feature modules
│   │   └── shared/       # Reusable code
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
├── Makefile
└── README.md
```

## 🌐 Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
SPOONACULAR_API_KEY=your_key_here
SPRING_PROFILES_ACTIVE=dev
VITE_API_BASE_URL=http://localhost:8080
```

Get your free API key: https://spoonacular.com/food-api

## 📝 License

MIT License - see LICENSE file for details

## 👥 Authors

Nahla aleikish - [@nahla531](https://github.com/nahla531)
