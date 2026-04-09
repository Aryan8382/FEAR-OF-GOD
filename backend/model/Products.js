const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  stock: {
    type: Number,
    default: 0
  },

  products: [{
    id: {
      type: String,
      required: true
    },
    name: {
      type: String,
      required: true
    },
    brand: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    currency: {
      type: String,
      default: "INR"
    },
    colors: [{
      name: {
        type: String,
        required: true
      },
      images: [{
        type: String
      }]
    }],
    sizes: [{
      value: {
        type: String,
        required: true
      },
      available: {
        type: Boolean,
        default: true
      }
    }],
    variants: [{
      color: {
        type: String,
        required: true
      },
      size: {
        type: String,
        required: true
      },
      available: {
        type: Boolean,
        default: true
      }
    }],
    description: {
      type: String
    },
    details: [{
      type: String
    }],
    shipping: {
      note: String,
      processingTime: String
    }
  }],

  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Product = mongoose.model('Product', productSchema);

module.exports = Product;