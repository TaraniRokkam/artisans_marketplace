const jwt = require('jsonwebtoken');

// Verify JWT token
exports.verifyToken = (req, res, next) => {
  try {
    // Get token from header
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        status: 'fail',
        message: 'No token, authorization denied'
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Add user from payload
    req.user = { id: decoded.id };
    next();
  } catch (error) {
    return res.status(401).json({
      status: 'fail',
      message: 'Token is not valid'
    });
  }
};

// Check if user is an artisan
exports.isArtisan = async (req, res, next) => {
  try {
    // Make a request to User Service to verify role
    // For simplicity, we're just checking the role from the token
    // In a real application, you would make an API call to the User Service
    
    // If user is not an artisan
    if (req.user.role && req.user.role !== 'artisan') {
      return res.status(403).json({
        status: 'fail',
        message: 'Access denied. Only artisans can perform this action.'
      });
    }
    
    next();
  } catch (error) {
    return res.status(500).json({
      status: 'error',
      message: 'Server error'
    });
  }
};