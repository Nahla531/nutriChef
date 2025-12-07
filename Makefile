.PHONY: help setup start stop clean test build docker-build docker-up docker-down

# Default target
help:
	@echo "NutriChef - Available Commands:"
	@echo "  make setup         - Initial project setup (install dependencies)"
	@echo "  make start         - Start both backend and frontend locally"
	@echo "  make stop          - Stop all running services"
	@echo "  make test          - Run all tests (backend + frontend)"
	@echo "  make clean         - Clean build artifacts"
	@echo "  make docker-build  - Build Docker images"
	@echo "  make docker-up     - Start services with Docker Compose"
	@echo "  make docker-down   - Stop Docker services"
	@echo "  make docker-logs   - View Docker container logs"
	@echo "  make build         - Build for production"

# Initial setup
setup:
	@echo "📦 Setting up NutriChef..."
	@echo "1️⃣  Checking Node.js version..."
	@command -v node > /dev/null && node --version || (echo "❌ Node.js not found. Install Node.js 20.18.0" && exit 1)
	@echo "2️⃣  Installing frontend dependencies..."
	cd frontend && yarn install
	@echo "3️⃣  Checking Maven..."
	@command -v mvn > /dev/null && mvn --version || (echo "❌ Maven not found. Install Maven 3.9+" && exit 1)
	@echo "4️⃣  Downloading backend dependencies..."
	cd backend && mvn dependency:go-offline
	@echo "✅ Setup complete! Copy .env.example to .env and add your API key."

# Start services locally
start:
	@echo "🚀 Starting NutriChef..."
	@echo "Starting backend on http://localhost:8080"
	cd backend && mvn spring-boot:run -DskipTests &
	@echo "Starting frontend on http://localhost:5173"
	cd frontend && yarn dev

# Stop services
stop:
	@echo "🛑 Stopping services..."
	@pkill -f "spring-boot:run" || true
	@pkill -f "vite" || true

# Run tests
test:
	@echo "🧪 Running tests..."
	@echo "Backend tests..."
	cd backend && mvn test
	@echo "Frontend tests..."
	cd frontend && yarn test

# Clean build artifacts
clean:
	@echo "🧹 Cleaning build artifacts..."
	cd backend && mvn clean
	cd frontend && yarn clean
	rm -rf backend/target
	rm -rf frontend/dist

# Build for production
build:
	@echo "📦 Building for production..."
	cd backend && mvn clean package -DskipTests
	cd frontend && yarn build

# Docker commands
docker-build:
	@echo "🐳 Building Docker images..."
	docker compose build

docker-up:
	@echo "🐳 Starting Docker containers..."
	docker compose up -d
	@echo "✅ Services running:"
	@echo "   Backend:  http://localhost:8080"
	@echo "   Frontend: http://localhost:5173"

docker-down:
	@echo "🐳 Stopping Docker containers..."
	docker compose down

docker-logs:
	docker compose logs -f

# Backend-specific
backend-test:
	cd backend && mvn test

backend-run:
	cd backend && mvn spring-boot:run

# Frontend-specific
frontend-test:
	cd frontend && yarn test

frontend-run:
	cd frontend && yarn dev

frontend-lint:
	cd frontend && yarn lint:fix

