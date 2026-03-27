# Ecommerce Microservices

This project implements an e-commerce platform using microservices architecture.

## Technologies

- **Backend**: Python Flask
- **Database**: MySQL
- **Frontend**: React with Vite
- **Authentication**: JWT tokens
- **Communication**: REST APIs
- **Containerization**: Docker

## Services

- **api-gateway**: API Gateway service
- **auth-service**: Handles user authentication and authorization
- **category-service**: Manages product categories
- **product-service**: Manages products
- **cart-service**: Manages shopping cart
- **order-service**: Manages orders
- **frontend**: React application

## Getting Started

1. Ensure Docker and Docker Compose are installed.
2. Clone the repository.
3. Navigate to the project directory.
4. Run `docker-compose up --build`
5. Access the frontend at `http://localhost:3000`
6. API Gateway at `http://localhost:5000`

## Environment Variables

Each service has a `.env` file for configuration.

## Development

Each service can be run individually for development.

For example, for auth-service:

```bash
cd auth-service
pip install -r requirements.txt
python app.py
```