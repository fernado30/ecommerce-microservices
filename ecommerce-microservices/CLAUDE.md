# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Running the Project

**Full stack (recommended):**
```bash
docker-compose up --build
```
- Frontend: http://localhost:3000
- API Gateway: http://localhost:5000
- MySQL: localhost:3306 (root/rootpassword)

**Individual backend service:**
```bash
cd <service-name>
pip install -r requirements.txt
python app.py
```

**Frontend only:**
```bash
cd frontend
npm install
npm run dev     # dev server on port 3000
npm run build   # production build
npm run preview # preview production build
```

## Architecture

This is a Python Flask + React microservices ecommerce application. All services are containerized with Docker.

**Services and ports:**
| Service | Internal Port | Description |
|---|---|---|
| api-gateway | 5000 | Routes all client requests to backend services |
| auth-service | 5001 | JWT authentication (login/logout) |
| category-service | 5002 | Product category CRUD |
| product-service | 5003 | Product CRUD |
| cart-service | 5004 | Shopping cart operations |
| order-service | 5005 | Order management |
| frontend | 3000 | React + Vite SPA |

**Request flow:** Frontend → API Gateway (5000) → individual services (5001–5005) → MySQL

Inter-service communication uses Docker network hostnames (e.g., `http://auth-service:5000`). The frontend only talks to the API Gateway.

## Backend Structure (uniform across all services)

```
<service>/
├── app.py          # Flask app factory and entry point
├── config.py       # Environment-based configuration
├── db.py           # MySQL connection via mysqlclient
├── models/         # Data models
├── routes/         # Flask Blueprint route definitions
├── schemas/        # Marshmallow validation/serialization schemas
├── services/       # Business logic layer
└── tests/          # Unit tests
```

**Key dependencies:** Flask 2.3.3, mysqlclient 2.2.0, PyJWT 2.8.0, marshmallow 3.20.1

The API Gateway uses `requests` to proxy to services and `flask-cors` for CORS (all origins allowed).

## Frontend Structure

React 18 SPA using React Router DOM, Axios for HTTP, and React Context (`AuthContext`) for auth state. All API calls go through `http://localhost:5000`.

## Database

Single MySQL instance shared across all services. Schema is initialized via `mysql-init.sql` (auto-runs on first container start). Key tables: `users`, `categories`, `products`, `carts`, `orders`, `order_items`.

Products have `is_on_sale` (boolean) and `discount_percentage` fields. No foreign key enforcement between services — services own their domain data.

## Environment Variables

Each service has a `.env` file. In Docker, `MYSQL_HOST` is set to `mysql` (the container name). Locally, it defaults to `localhost`. Auth service uses `SECRET_KEY` for JWT signing.

## Notes

- JWT tokens expire in 1 hour; passwords are stored unhashed (dev-only setup)
- All Flask services run in debug mode with auto-reload
- Database schema and seed data (Electronics category + 3 sample products) live in `mysql-init.sql`
