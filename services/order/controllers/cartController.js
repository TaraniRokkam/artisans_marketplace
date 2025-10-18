const Cart = require('../models/Cart');
const axios = require('axios');

// Get cart for a customer
exports.getCart = async (req, res) => {
  try {
    const customerId = req.user.id;

    let cart = await Cart.findOne({ customerId });

    if (!cart) {
      // Create a new cart if one doesn't exist
      cart = await Cart.create({
        customerId,
        items: []
      });
    }

    res.status(200).json({
      status: 'success',
      data: {
        cart
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      message: error.message
    });
  }
};

// Add item to cart
exports.addToCart = async (req, res) => {
  try {
    const customerId = req.user.id;
    const { productId, quantity = 1 } = req.body;

    if (!productId) {
      return res.status(400).json({
        status: 'fail',
        message: 'Product ID is required'
      });
    }

    // Fetch product details from Product Service
    // In a real application, you would make an API call to the Product Service
    // For simplicity, we're mocking the product data
    try {
      const productResponse = await axios.get(
        `${process.env.PRODUCT_SERVICE_URL}/api/products/${productId}`
      );
      
      const product = productResponse.data.data.product;

      if (!product) {
        return res.status(404).json({
          status: 'fail',
          message: 'Product not found'
        });
      }

      if (product.stockCount < quantity) {
        return res.status(400).json({
          status: 'fail',
          message: 'Not enough stock available'
        });
      }

      // Find or create cart
      let cart = await Cart.findOne({ customerId });

      if (!cart) {
        cart = await Cart.create({
          customerId,
          items: []
        });
      }

      // Check if product already exists in cart
      const itemIndex = cart.items.findIndex(
        item => item.productId.toString() === productId
      );

      if (itemIndex > -1) {
        // Product exists in cart, update quantity
        const newQuantity = cart.items[itemIndex].quantity + quantity;
        
        if (product.stockCount < newQuantity) {
          return res.status(400).json({
            status: 'fail',
            message: 'Not enough stock available'
          });
        }
        
        cart.items[itemIndex].quantity = newQuantity;
      } else {
        // Product does not exist in cart, add new item
        cart.items.push({
          productId,
          title: product.title,
          price: product.price,
          quantity,
          image: product.images[0],
          artisanId: product.artisanId,
          artisanName: product.artisanName,
          stockCount: product.stockCount
        });
      }

      await cart.save();

      res.status(200).json({
        status: 'success',
        data: {
          cart
        }
      });
    } catch (error) {
      return res.status(500).json({
        status: 'error',
        message: 'Error fetching product details'
      });
    }
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      message: error.message
    });
  }
};

// Update cart item quantity
exports.updateCartItem = async (req, res) => {
  try {
    const customerId = req.user.id;
    const { productId } = req.params;
    const { quantity } = req.body;

    if (!quantity || quantity < 1) {
      return res.status(400).json({
        status: 'fail',
        message: 'Quantity must be at least 1'
      });
    }

    const cart = await Cart.findOne({ customerId });

    if (!cart) {
      return res.status(404).json({
        status: 'fail',
        message: 'Cart not found'
      });
    }

    const itemIndex = cart.items.findIndex(
      item => item.productId.toString() === productId
    );

    if (itemIndex === -1) {
      return res.status(404).json({
        status: 'fail',
        message: 'Item not found in cart'
      });
    }

    // Check if requested quantity is available in stock
    if (cart.items[itemIndex].stockCount < quantity) {
      return res.status(400).json({
        status: 'fail',
        message: 'Not enough stock available'
      });
    }

    cart.items[itemIndex].quantity = quantity;
    await cart.save();

    res.status(200).json({
      status: 'success',
      data: {
        cart
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      message: error.message
    });
  }
};

// Remove item from cart
exports.removeFromCart = async (req, res) => {
  try {
    const customerId = req.user.id;
    const { productId } = req.params;

    const cart = await Cart.findOne({ customerId });

    if (!cart) {
      return res.status(404).json({
        status: 'fail',
        message: 'Cart not found'
      });
    }

    const itemIndex = cart.items.findIndex(
      item => item.productId.toString() === productId
    );

    if (itemIndex === -1) {
      return res.status(404).json({
        status: 'fail',
        message: 'Item not found in cart'
      });
    }

    cart.items.splice(itemIndex, 1);
    await cart.save();

    res.status(200).json({
      status: 'success',
      data: {
        cart
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      message: error.message
    });
  }
};

// Clear cart
exports.clearCart = async (req, res) => {
  try {
    const customerId = req.user.id;

    const cart = await Cart.findOne({ customerId });

    if (!cart) {
      return res.status(404).json({
        status: 'fail',
        message: 'Cart not found'
      });
    }

    cart.items = [];
    await cart.save();

    res.status(200).json({
      status: 'success',
      data: {
        cart
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      message: error.message
    });
  }
};