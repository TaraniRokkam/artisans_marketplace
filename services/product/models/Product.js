const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'A product must have a title'],
    trim: true,
    maxlength: [100, 'A product title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'A product must have a description'],
    trim: true
  },
  price: {
    type: Number,
    required: [true, 'A product must have a price'],
    min: [0, 'Price must be above 0']
  },
  images: [
    {
      type: String,
      required: [true, 'A product must have at least one image']
    }
  ],
  category: {
    type: String,
    required: [true, 'A product must belong to a category'],
    enum: {
      values: [
        'pottery',
        'jewelry',
        'textiles',
        'woodwork',
        'glasswork',
        'leatherwork',
        'metalwork',
        'painting',
        'sculpture',
        'other'
      ],
      message: 'Category is either: pottery, jewelry, textiles, woodwork, glasswork, leatherwork, metalwork, painting, sculpture, or other'
    }
  },
  stockCount: {
    type: Number,
    required: [true, 'A product must have a stock count'],
    min: [0, 'Stock count must be at least 0'],
    default: 1
  },
  artisanId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'A product must belong to an artisan']
  },
  artisanName: {
    type: String,
    required: [true, 'A product must have an artisan name']
  },
  featured: {
    type: Boolean,
    default: false
  },
  dimensions: {
    height: Number,
    width: Number,
    depth: Number,
    unit: {
      type: String,
      enum: ['cm', 'in'],
      default: 'cm'
    }
  },
  weight: {
    value: Number,
    unit: {
      type: String,
      enum: ['g', 'kg', 'oz', 'lb'],
      default: 'g'
    }
  },
  materials: [String],
  handmadeCertified: {
    type: Boolean,
    default: true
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
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual populate for reviews (if implemented later)
productSchema.virtual('reviews', {
  ref: 'Review',
  foreignField: 'product',
  localField: '_id'
});

// Index for faster queries
productSchema.index({ price: 1, category: 1 });
productSchema.index({ artisanId: 1 });

const Product = mongoose.model('Product', productSchema);

module.exports = Product;