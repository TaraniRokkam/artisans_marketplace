import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Sample product data with real images
const sampleProducts = [
  {
    _id: '1',
    name: 'Handcrafted Ceramic Mug',
    description: 'Beautiful handcrafted ceramic mug with unique glaze pattern. Perfect for your morning coffee or tea.',
    price: 1999,
    category: 'Pottery',
    images: [
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&h=400&fit=crop'
    ],
    artisan: {
      _id: 'a1',
      name: 'Emma Johnson',
      bio: 'Ceramic artist specializing in functional pottery'
    },
    stock: 15,
    featured: true,
    topSelling: true,
    soldCount: 120
  },
  {
    _id: '2',
    name: 'Hand-woven Wall Hanging',
    description: 'Beautifully textured wall hanging made with natural fibers and sustainable materials.',
    price: 7499,
    category: 'Textiles',
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop'
    ],
    artisan: {
      _id: 'a2',
      name: 'Miguel Santos',
      bio: 'Textile artist focused on sustainable materials'
    },
    stock: 8,
    featured: true,
    topSelling: true,
    soldCount: 95
  },
  {
    _id: '3',
    name: 'Handmade Silver Earrings',
    description: 'Elegant sterling silver earrings with a modern, minimalist design.',
    price: 3699,
    category: 'Jewelry',
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=600&h=400&fit=crop'
    ],
    artisan: {
      _id: 'a3',
      name: 'Sarah Chen',
      bio: 'Metalsmith creating contemporary jewelry'
    },
    stock: 20,
    featured: false,
    topSelling: true,
    soldCount: 150
  },
  {
    _id: '4',
    name: 'Wooden Cutting Board',
    description: 'Handcrafted cutting board made from sustainable hardwood with unique grain patterns.',
    price: 4999,
    category: 'Woodworking',
    images: [
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=600&h=400&fit=crop'
    ],
    artisan: {
      _id: 'a4',
      name: 'David Miller',
      bio: 'Woodworker specializing in kitchen items'
    },
    stock: 12,
    featured: true,
    topSelling: true,
    soldCount: 85
  },
  {
    _id: '5',
    name: 'Hand-painted Silk Scarf',
    description: 'Luxurious silk scarf with hand-painted abstract design in vibrant colors.',
    price: 6299,
    category: 'Textiles',
    images: [
      'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=600&h=400&fit=crop'
    ],
    artisan: {
      _id: 'a5',
      name: 'Amara Patel',
      bio: 'Textile artist specializing in silk painting'
    },
    stock: 7,
    featured: true,
    topSelling: true,
    soldCount: 78
  },
  {
    _id: '6',
    name: 'Stained Glass Suncatcher',
    description: 'Colorful stained glass suncatcher that creates beautiful light patterns.',
    price: 2899,
    category: 'Home Decor',
    images: [
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600&h=400&fit=crop'
    ],
    artisan: {
      _id: 'a6',
      name: 'Thomas Wright',
      bio: 'Glass artist with focus on traditional techniques'
    },
    stock: 9,
    featured: false,
    topSelling: true,
    soldCount: 110
  },
  {
    _id: '7',
    name: 'Handmade Leather Journal',
    description: 'Rustic leather journal with handmade paper pages, perfect for sketching or writing.',
    price: 3299,
    category: 'Accessories',
    images: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop'
    ],
    artisan: {
      _id: 'a7',
      name: 'Olivia Bennett',
      bio: 'Bookbinder and leather worker'
    },
    stock: 15,
    featured: true,
    topSelling: true,
    soldCount: 92
  },
  {
    _id: '8',
    name: 'Abstract Canvas Painting',
    description: 'Original abstract painting on canvas with vibrant colors and textures.',
    price: 10799,
    category: 'Art',
    images: [
      'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=600&h=400&fit=crop'
    ],
    artisan: {
      _id: 'a8',
      name: 'Marcus Lee',
      bio: 'Contemporary painter exploring color and form'
    },
    stock: 3,
    featured: true,
    topSelling: true,
    soldCount: 65
  },
  {
    _id: '9',
    name: 'Handwoven Basket Set',
    description: 'Set of three handwoven baskets made from natural rattan, perfect for storage and decoration.',
    price: 5499,
    category: 'Home Decor',
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop'
    ],
    artisan: {
      _id: 'a9',
      name: 'Rosa Martinez',
      bio: 'Traditional basket weaver using ancestral techniques'
    },
    stock: 6,
    featured: true,
    topSelling: false,
    soldCount: 45
  },
  {
    _id: '10',
    name: 'Ceramic Dinner Plate Set',
    description: 'Set of 4 handcrafted ceramic dinner plates with beautiful blue and white patterns.',
    price: 8999,
    category: 'Pottery',
    images: [
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&h=400&fit=crop'
    ],
    artisan: {
      _id: 'a1',
      name: 'Emma Johnson',
      bio: 'Ceramic artist specializing in functional pottery'
    },
    stock: 10,
    featured: false,
    topSelling: true,
    soldCount: 88
  },
  {
    _id: '11',
    name: 'Handforged Iron Candle Holders',
    description: 'Pair of handforged iron candle holders with rustic finish, perfect for creating ambiance.',
    price: 4299,
    category: 'Home Decor',
    images: [
      'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop'
    ],
    artisan: {
      _id: 'a10',
      name: 'James Wilson',
      bio: 'Blacksmith creating functional art pieces'
    },
    stock: 8,
    featured: true,
    topSelling: false,
    soldCount: 32
  },
  {
    _id: '12',
    name: 'Embroidered Throw Pillow',
    description: 'Beautifully embroidered throw pillow with traditional patterns in vibrant colors.',
    price: 2799,
    category: 'Textiles',
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop'
    ],
    artisan: {
      _id: 'a2',
      name: 'Miguel Santos',
      bio: 'Textile artist focused on sustainable materials'
    },
    stock: 12,
    featured: false,
    topSelling: true,
    soldCount: 67
  }
];

const initialState = {
  products: sampleProducts,
  product: null,
  featuredProducts: sampleProducts.filter(product => product.featured),
  artisanProducts: [],
  isLoading: false,
  isError: false,
  isSuccess: true,
  message: '',
  pagination: {
    page: 1,
    pages: 1,
    total: 12,
  },
};

// Get all products with filtering, sorting, and pagination
export const getProducts = createAsyncThunk(
  'products/getAll',
  async (params, thunkAPI) => {
    try {
      const { keyword = '', category = '', page = 1, limit = 10, sort = '-createdAt', minPrice, maxPrice } = params || {};
      
      let queryString = `/api/products?page=${page}&limit=${limit}&sort=${sort}`;
      
      if (keyword) queryString += `&keyword=${keyword}`;
      if (category) queryString += `&category=${category}`;
      if (minPrice) queryString += `&minPrice=${minPrice}`;
      if (maxPrice) queryString += `&maxPrice=${maxPrice}`;
      
      const response = await axios.get(queryString);
      return response.data;
    } catch (error) {
      const message = error.response && error.response.data.message
        ? error.response.data.message
        : error.message;
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get featured products
export const getFeaturedProducts = createAsyncThunk(
  'products/getFeatured',
  async (_, thunkAPI) => {
    try {
      const response = await axios.get('/api/products?featured=true&limit=6');
      return response.data;
    } catch (error) {
      const message = error.response && error.response.data.message
        ? error.response.data.message
        : error.message;
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get product by ID
export const getProductById = createAsyncThunk(
  'products/getById',
  async (id, thunkAPI) => {
    try {
      const response = await axios.get(`/api/products/${id}`);
      return response.data;
    } catch (error) {
      const message = error.response && error.response.data.message
        ? error.response.data.message
        : error.message;
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get products by artisan ID
export const getProductsByArtisan = createAsyncThunk(
  'products/getByArtisan',
  async (artisanId, thunkAPI) => {
    try {
      const response = await axios.get(`/api/products/artisan/${artisanId}`);
      return response.data;
    } catch (error) {
      const message = error.response && error.response.data.message
        ? error.response.data.message
        : error.message;
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Create product (artisan only)
export const createProduct = createAsyncThunk(
  'products/create',
  async (productData, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user.token;
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`,
        },
      };
      const response = await axios.post('/api/products', productData, config);
      return response.data;
    } catch (error) {
      const message = error.response && error.response.data.message
        ? error.response.data.message
        : error.message;
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Update product (artisan only)
export const updateProduct = createAsyncThunk(
  'products/update',
  async ({ id, productData }, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user.token;
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`,
        },
      };
      const response = await axios.put(`/api/products/${id}`, productData, config);
      return response.data;
    } catch (error) {
      const message = error.response && error.response.data.message
        ? error.response.data.message
        : error.message;
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Delete product (artisan only)
export const deleteProduct = createAsyncThunk(
  'products/delete',
  async (id, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user.token;
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      await axios.delete(`/api/products/${id}`, config);
      return id;
    } catch (error) {
      const message = error.response && error.response.data.message
        ? error.response.data.message
        : error.message;
      return thunkAPI.rejectWithValue(message);
    }
  }
);

export const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    resetProductState: (state) => {
      state.isLoading = false;
      state.isError = false;
      state.isSuccess = true;
      state.message = '';
    },
    resetProductDetail: (state) => {
      state.product = null;
    },
    // Add a reducer to get product by ID from sample data
    getProductByIdLocal: (state, action) => {
      state.product = state.products.find(p => p._id === action.payload);
      state.selectedProduct = state.products.find(p => p._id === action.payload);
      state.isLoading = false;
      state.isSuccess = true;
    },
    // Add a reducer to get products by artisan from sample data
    getProductsByArtisanLocal: (state, action) => {
      state.artisanProducts = state.products.filter(p => p.artisan._id === action.payload);
      state.isLoading = false;
      state.isSuccess = true;
    },
  },
  extraReducers: (builder) => {
    builder
      // Get all products cases
      .addCase(getProducts.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.products = action.payload.products;
        state.pagination = {
          page: action.payload.page,
          pages: action.payload.pages,
          total: action.payload.total,
        };
      })
      .addCase(getProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      // Get featured products cases
      .addCase(getFeaturedProducts.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getFeaturedProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.featuredProducts = action.payload.products;
      })
      .addCase(getFeaturedProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      // Get product by ID cases
      .addCase(getProductById.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getProductById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.product = action.payload;
      })
      .addCase(getProductById.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      // Get products by artisan cases
      .addCase(getProductsByArtisan.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getProductsByArtisan.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.artisanProducts = action.payload.products;
      })
      .addCase(getProductsByArtisan.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      // Create product cases
      .addCase(createProduct.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.products.unshift(action.payload);
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      // Update product cases
      .addCase(updateProduct.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.products = state.products.map((product) =>
          product._id === action.payload._id ? action.payload : product
        );
        state.product = action.payload;
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      // Delete product cases
      .addCase(deleteProduct.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.products = state.products.filter(
          (product) => product._id !== action.payload
        );
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export const { resetProductState, resetProductDetail, getProductByIdLocal, getProductsByArtisanLocal } = productSlice.actions;

export const selectAllProducts = (state) => state.products.products;
export const selectFeaturedProducts = (state) => state.products.featuredProducts;
export const selectTopSellingProducts = (state) => state.products.products.filter(product => product.topSelling);

// Get top selling products by category
export const selectTopSellingByCategory = (state) => {
  const products = state.products.products;
  const categories = [...new Set(products.map(product => product.category))];
  
  return categories.map(category => {
    const categoryProducts = products.filter(product => 
      product.category === category && product.topSelling
    );
    return {
      category,
      products: categoryProducts
    };
  });
};

export default productSlice.reducer;