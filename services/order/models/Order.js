const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: [1, 'Quantity cannot be less than 1']
  },
  image: {
    type: String,
    required: true
  },
  artisanId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },
  artisanName: {
    type: String,
    required: true
  }
});

const orderSchema = new mongoose.Schema({
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    required: [true, 'An order must belong to a customer']
  },
  customerName: {
    type: String,
    required: [true, 'An order must have a customer name']
  },
  items: [orderItemSchema],
  shippingAddress: {
    street: {
      type: String,
      required: [true, 'Shipping address must have a street']
    },
    city: {
      type: String,
      required: [true, 'Shipping address must have a city']
    },
    state: {
      type: String,
      required: [true, 'Shipping address must have a state']
    },
    zipCode: {
      type: String,
      required: [true, 'Shipping address must have a zip code']
    },
    country: {
      type: String,
      required: [true, 'Shipping address must have a country']
    }
  },
  paymentMethod: {
    type: String,
    required: [true, 'An order must have a payment method'],
    enum: {
      values: ['credit_card', 'paypal', 'stripe'],
      message: 'Payment method is either: credit_card, paypal, or stripe'
    }
  },
  paymentResult: {
    id: String,
    status: String,
    update_time: String,
    email_address: String
  },
  totalPrice: {
    type: Number,
    required: [true, 'An order must have a total price']
  },
  status: {
    type: String,
    required: true,
    enum: {
      values: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
      message: 'Status is either: pending, processing, shipped, delivered, or cancelled'
    },
    default: 'pending'
  },
  isPaid: {
    type: Boolean,
    required: true,
    default: false
  },
  paidAt: {
    type: Date
  },
  isDelivered: {
    type: Boolean,
    required: true,
    default: false
  },
  deliveredAt: {
    type: Date
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

const Order = mongoose.model('Order', orderSchema);

module.exports = Order;