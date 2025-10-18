require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { createProxyMiddleware } = require('http-proxy-middleware');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 5004;

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// JWT Authentication Middleware
const authenticateJWT = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (authHeader) {
    const token = authHeader.split(' ')[1];
    
    jwt.verify(token, process.env.JWT_SECRET || 'your_jwt_secret', (err, user) => {
      if (err) {
        return res.sendStatus(403);
      }
      
      req.user = user;
      next();
    });
  } else {
    // Allow certain routes without authentication
    const publicPaths = [
      '/api/users/login', 
      '/api/users/register',
      '/api/products'
    ];
    
    // Check if the current path is public
    const isPublicPath = publicPaths.some(path => 
      req.path.startsWith(path) && req.method === 'GET'
    );
    
    if (isPublicPath || 
        (req.path.startsWith('/api/products') && req.method === 'GET')) {
      next();
    } else {
      res.sendStatus(401);
    }
  }
};

// Service endpoints
const userServiceProxy = createProxyMiddleware({
  target: process.env.USER_SERVICE_URL || 'http://localhost:5001',
  changeOrigin: true,
  pathRewrite: {
    '^/api/users': '/api/users'
  }
});

const productServiceProxy = createProxyMiddleware({
  target: process.env.PRODUCT_SERVICE_URL || 'http://localhost:5002',
  changeOrigin: true,
  pathRewrite: {
    '^/api/products': '/api/products'
  }
});

const orderServiceProxy = createProxyMiddleware({
  target: process.env.ORDER_SERVICE_URL || 'http://localhost:5003',
  changeOrigin: true,
  pathRewrite: {
    '^/api/orders': '/api/orders'
  }
});

// Routes
app.use('/api/users', userServiceProxy);
app.use('/api/products', productServiceProxy);
app.use('/api/orders', authenticateJWT, orderServiceProxy);
app.use('/api/cart', authenticateJWT, orderServiceProxy);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'Gateway is up and running!' });
});

// Handle 404
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
});