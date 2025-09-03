# URL Shortener

This project is a URL shortening service built with NestJS.

## Components Used

*   **NestJS**: A progressive Node.js framework for building efficient and scalable server-side applications.
*   **PostgreSQL**: Used as the primary database for persistence, storing the original and shortened URLs.
*   **Redis**: Utilized for caching recently resolved short URLs to improve response times and reduce database load.
*   **Bloom Filter**: Implemented to efficiently check for the existence of short codes before querying the database, further reducing database lookups for non-existent short URLs.
*   **Docker & Docker Compose**: For containerization and orchestration of the application, database, and cache services.
*   **Swagger (OpenAPI)**: Provides interactive API documentation for easy exploration and testing of the API endpoints.

## Setup and Running the Project with Docker

This project uses Docker and Docker Compose for easy setup and local development.

### Prerequisites

*   Docker
*   Docker Compose

### 1. Environment Variables

Create a `.env` file in the root directory of the project with the following content:

```dotenv
NODE_ENV=development
PORT=3000

API_KEY=my-super-secret-key

DB_DIALECT=postgres
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=0000
DB_NAME=us_db

REDIS_HOST=localhost
REDIS_PORT=6379
```

**Note**: Remember to replace `my-super-secret-key` with a strong, unique API key.

### 2. Build and Run with Docker Compose

To build and start all services (NestJS app, PostgreSQL, Redis), run the following command in the project root:

```bash
docker-compose up --build
```

This command will:
*   Build the Docker image for the NestJS application.
*   Start the PostgreSQL container, initializing the `us_db` database.
*   Start the Redis container.
*   Start the NestJS application, which will connect to PostgreSQL and Redis.

The application will be accessible at `http://localhost:3000`.

## API Documentation (Swagger)

The API documentation is available via Swagger UI.

### Accessing Swagger UI

Once the application is running (see "Build and Run with Docker Compose" section), open your web browser and navigate to:

```
http://localhost:3000/api/docs
```

### Testing Endpoints with API Key

Some endpoints are protected by an API key. To test these endpoints:

1.  Click the "Authorize" button at the top right of the Swagger UI.
2.  In the dialog, enter your API key (e.g., `my-super-secret-key` if you used the default in your `.env` file) into the `X-API-KEY` field.
3.  Click "Authorize" and then "Close".

You can now execute requests against protected endpoints.

### Notes

I have protected some admin only endpoints like domain allow lists and analytics using API key. However in a real environment there would be some kind of RBAC authorization to let admins only use these endpoints.
