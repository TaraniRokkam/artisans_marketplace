# Artisan Marketplace

A microservices-based e-commerce platform connecting artisans with customers who appreciate handcrafted products.

## Project Overview

Artisan Marketplace is a full-stack application built with a microservices architecture. It allows artisans to showcase and sell their handcrafted products while providing customers with a seamless shopping experience.

## Architecture

The application is built using the following architecture:

- **API Gateway**: Acts as a single entry point for all client requests, handling authentication and routing to appropriate microservices.
- **Microservices**:
  - **User Service**: Manages user accounts, authentication, and profiles.
  - **Product Service**: Handles product listings, categories, and inventory.
  - **Order Service**: Processes orders, shopping carts, and payment.
- **Frontend**: React application with Redux for state management and Tailwind CSS for styling.
- **Databases**: Each microservice has its own MongoDB database.

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

### Frontend
- React
- Redux Toolkit
- React Router
- Tailwind CSS
- Headless UI

### DevOps
- Docker
- Docker Compose

## Features

### For Customers
- Browse products by category
- Search for products
- View product details
- Add products to cart
- Checkout and place orders
- Track order status
- View order history
- Manage user profile

### For Artisans
- Create and manage product listings
- Upload product images
- Track inventory
- Manage orders
- Update order status
- View sales analytics

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- Docker and Docker Compose
- MongoDB (if running without Docker)

### Installation and Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/artisan-marketplace.git
   cd artisan-marketplace
   ```

2. Using Docker (recommended):
   ```bash
   docker-compose up
   ```
   This will start all services, including MongoDB instances.

3. Manual setup (without Docker):
   - Install dependencies for each service and the client:
     ```bash
     # Gateway
     cd services/gateway
     npm install
     
     # User Service
     cd ../user
     npm install
     
     # Product Service
     cd ../product
     npm install
     
     # Order Service
     cd ../order
     npm install
     
     # Client
     cd ../../client
     npm install
     ```
   - Create `.env` files in each service directory based on the provided examples
   - Start MongoDB instances
   - Start each service:
     ```bash
     npm run dev
     ```
   - Start the client:
     ```bash
     npm start
     ```

### Accessing the Application

- Frontend: http://localhost:3000
- API Gateway: http://localhost:5000
- User Service: http://localhost:5001
- Product Service: http://localhost:5002
- Order Service: http://localhost:5003

## API Documentation

### User Service (http://localhost:5001)

- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get user profile (protected)
- `PUT /api/users/profile` - Update user profile (protected)
- `GET /api/users/artisans` - Get all artisans
- `GET /api/users/:id` - Get user by ID

### Product Service (http://localhost:5002)

- `GET /api/products` - Get all products (with filtering, sorting, pagination)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (artisan only)
- `PUT /api/products/:id` - Update product (artisan only)
- `DELETE /api/products/:id` - Delete product (artisan only)
- `GET /api/products/artisan/:artisanId` - Get products by artisan
- `GET /api/products/category/:category` - Get products by category
- `PATCH /api/products/:id/stock` - Update product stock (artisan only)

### Order Service (http://localhost:5003)

- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PATCH /api/cart/:itemId` - Update cart item quantity
- `DELETE /api/cart/:itemId` - Remove item from cart
- `DELETE /api/cart` - Clear cart
- `POST /api/orders` - Create order
- `GET /api/orders/my-orders` - Get customer orders
- `GET /api/orders/:id` - Get order by ID
- `GET /api/orders/artisan/orders` - Get artisan orders
- `PATCH /api/orders/:id/status` - Update order status (artisan only)
- `PATCH /api/orders/:id/cancel` - Cancel order (customer only)

## Project Structure

```
artisan-marketplace/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── store/          # Redux store and slices
│   │   ├── App.js          # Main app component
│   │   └── index.js        # Entry point
│   ├── package.json
│   └── Dockerfile
├── services/
│   ├── gateway/            # API Gateway
│   │   ├── server.js
│   │   ├── package.json
│   │   └── Dockerfile
│   ├── user/               # User Service
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── server.js
│   │   ├── package.json
│   │   └── Dockerfile
│   ├── product/            # Product Service
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── server.js
│   │   ├── package.json
│   │   └── Dockerfile
│   └── order/              # Order Service
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── server.js
│       ├── package.json
│       └── Dockerfile
├── docker-compose.yml
└── README.md
```

## License

This project is licensed under the MIT License.

## Acknowledgements

- [Express.js](https://expressjs.com/)
- [React](https://reactjs.org/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [MongoDB](https://www.mongodb.com/)
- [Mongoose](https://mongoosejs.com/)
- [Docker](https://www.docker.com/)