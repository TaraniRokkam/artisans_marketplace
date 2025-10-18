# Development Guide

## Quick Start (Frontend Only)

Since Docker is not available, you can run just the frontend with sample data:

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Running the Frontend

1. Navigate to the client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser to `http://localhost:3000`

### Features Available in Frontend-Only Mode

- ✅ Browse products with real images
- ✅ View product details
- ✅ Filter products by category and artisan
- ✅ Search functionality
- ✅ View artisan profiles
- ✅ Responsive design
- ❌ User authentication (login/register)
- ❌ Add to cart functionality
- ❌ Order management

### Sample Data

The application includes sample data with:
- 12 handcrafted products
- 10 unique artisans
- Real product images from Unsplash
- Multiple categories (Pottery, Textiles, Jewelry, etc.)

## Full Stack Development (Requires Docker)

To run the complete application with backend services:

1. Install Docker Desktop
2. Run: `docker-compose up --build`
3. Access:
   - Frontend: http://localhost:3000
   - API Gateway: http://localhost:5000
   - Services: ports 5001-5003

## Project Structure

```
artisan-marketplace/
├── client/                 # React frontend
├── services/
│   ├── gateway/           # API Gateway
│   ├── user/              # User authentication service
│   ├── product/           # Product management service
│   └── order/             # Order and cart service
├── docker-compose.yml     # Docker configuration
└── README.md             # Project documentation
```

## Development Status

### ✅ Completed
- Frontend application with React + Redux
- Product catalog with filtering and search
- Artisan profiles and listings
- Responsive UI with Tailwind CSS
- Sample data with real images
- Microservices architecture setup

### 🚧 In Progress
- Backend API implementation
- User authentication system
- Cart and order management
- Payment integration

### 📋 Todo
- Admin dashboard
- Image upload functionality
- Email notifications
- Advanced search and recommendations
- Mobile app