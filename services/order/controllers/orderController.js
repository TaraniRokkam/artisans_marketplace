const Order = require('../models/Order');
const Cart = require('../models/Cart');
const axios = require('axios');

// Create a new order from cart
exports.createOrder = async (req, res) => {
  try {
    const customerId = req.user.id;
    const { shippingAddress, paymentMethod } = req.body;

    if (!shippingAddress || !paymentMethod) {
      return res.status(400).json({
        status: 'fail',
        message: 'Shipping address and payment method are required'
      });
    }

    // Get customer's cart
    const cart = await Cart.findOne({ customerId });

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        status: 'fail',
        message: 'Cart is empty'
      });
    }

    // Get customer details from User Service
    try {
      const userResponse = await axios.get(
        `${process.env.USER_SERVICE_URL}/api/users/${customerId}`,
        {
          headers: {
            Authorization: req.headers.authorization
          }
        }
      );
      
      const customer = userResponse.data.data.user;

      // Calculate total price
      const totalPrice = cart.items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      );

      // Create order
      const order = await Order.create({
        customerId,
        customerName: customer.name,
        items: cart.items,
        shippingAddress,
        paymentMethod,
        totalPrice,
        status: 'pending',
        isPaid: false,
        isDelivered: false
      });

      // Process payment (mock)
      // In a real application, you would integrate with a payment gateway
      const paymentResult = {
        id: `PAY-${Math.random().toString(36).substring(2, 15)}`,
        status: 'completed',
        update_time: new Date().toISOString(),
        email_address: customer.email
      };

      // Update order with payment result
      order.paymentResult = paymentResult;
      order.isPaid = true;
      order.paidAt = Date.now();
      order.status = 'processing';
      await order.save();

      // Update product stock
      for (const item of cart.items) {
        try {
          await axios.patch(
            `${process.env.PRODUCT_SERVICE_URL}/api/products/${item.productId}/stock`,
            {
              stockCount: item.stockCount - item.quantity
            },
            {
              headers: {
                Authorization: req.headers.authorization
              }
            }
          );
        } catch (error) {
          console.error(`Error updating stock for product ${item.productId}:`, error.message);
        }
      }

      // Clear cart
      cart.items = [];
      await cart.save();

      res.status(201).json({
        status: 'success',
        data: {
          order
        }
      });
    } catch (error) {
      return res.status(500).json({
        status: 'error',
        message: 'Error fetching customer details'
      });
    }
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      message: error.message
    });
  }
};

// Get all orders for a customer
exports.getCustomerOrders = async (req, res) => {
  try {
    const customerId = req.user.id;

    const orders = await Order.find({ customerId }).sort('-createdAt');

    res.status(200).json({
      status: 'success',
      results: orders.length,
      data: {
        orders
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      message: error.message
    });
  }
};

// Get a single order by ID
exports.getOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        status: 'fail',
        message: 'Order not found'
      });
    }

    // Check if the order belongs to the authenticated user
    if (order.customerId.toString() !== req.user.id) {
      return res.status(403).json({
        status: 'fail',
        message: 'You can only view your own orders'
      });
    }

    res.status(200).json({
      status: 'success',
      data: {
        order
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      message: error.message
    });
  }
};

// Get orders for an artisan
exports.getArtisanOrders = async (req, res) => {
  try {
    const artisanId = req.user.id;

    // Find orders that contain items from this artisan
    const orders = await Order.find({
      'items.artisanId': artisanId
    }).sort('-createdAt');

    // Filter out items that don't belong to this artisan
    const filteredOrders = orders.map(order => {
      const filteredItems = order.items.filter(
        item => item.artisanId.toString() === artisanId
      );

      return {
        _id: order._id,
        customerId: order.customerId,
        customerName: order.customerName,
        items: filteredItems,
        shippingAddress: order.shippingAddress,
        status: order.status,
        isPaid: order.isPaid,
        paidAt: order.paidAt,
        isDelivered: order.isDelivered,
        deliveredAt: order.deliveredAt,
        createdAt: order.createdAt,
        updatedAt: order.updatedAt
      };
    });

    res.status(200).json({
      status: 'success',
      results: filteredOrders.length,
      data: {
        orders: filteredOrders
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      message: error.message
    });
  }
};

// Update order status (for artisans)
exports.updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const artisanId = req.user.id;

    if (!status) {
      return res.status(400).json({
        status: 'fail',
        message: 'Status is required'
      });
    }

    const order = await Order.findById(id);

    if (!order) {
      return res.status(404).json({
        status: 'fail',
        message: 'Order not found'
      });
    }

    // Check if the order contains items from this artisan
    const hasArtisanItems = order.items.some(
      item => item.artisanId.toString() === artisanId
    );

    if (!hasArtisanItems) {
      return res.status(403).json({
        status: 'fail',
        message: 'You can only update orders containing your products'
      });
    }

    // Update order status
    order.status = status;

    // If status is 'delivered', update isDelivered and deliveredAt
    if (status === 'delivered') {
      order.isDelivered = true;
      order.deliveredAt = Date.now();
    }

    await order.save();

    res.status(200).json({
      status: 'success',
      data: {
        order
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      message: error.message
    });
  }
};

// Cancel an order (for customers)
exports.cancelOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const customerId = req.user.id;

    const order = await Order.findById(id);

    if (!order) {
      return res.status(404).json({
        status: 'fail',
        message: 'Order not found'
      });
    }

    // Check if the order belongs to the authenticated user
    if (order.customerId.toString() !== customerId) {
      return res.status(403).json({
        status: 'fail',
        message: 'You can only cancel your own orders'
      });
    }

    // Check if the order can be cancelled
    if (order.status !== 'pending' && order.status !== 'processing') {
      return res.status(400).json({
        status: 'fail',
        message: 'Order cannot be cancelled at this stage'
      });
    }

    // Update order status
    order.status = 'cancelled';
    await order.save();

    // Restore product stock
    for (const item of order.items) {
      try {
        // Get current stock
        const productResponse = await axios.get(
          `${process.env.PRODUCT_SERVICE_URL}/api/products/${item.productId}`
        );
        
        const product = productResponse.data.data.product;
        
        // Update stock
        await axios.patch(
          `${process.env.PRODUCT_SERVICE_URL}/api/products/${item.productId}/stock`,
          {
            stockCount: product.stockCount + item.quantity
          },
          {
            headers: {
              Authorization: req.headers.authorization
            }
          }
        );
      } catch (error) {
        console.error(`Error restoring stock for product ${item.productId}:`, error.message);
      }
    }

    res.status(200).json({
      status: 'success',
      data: {
        order
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      message: error.message
    });
  }
};