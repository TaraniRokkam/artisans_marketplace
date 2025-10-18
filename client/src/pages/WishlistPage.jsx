import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { removeFromWishlist, clearWishlist } from '../store/slices/wishlistSlice';
import { addToCart } from '../store/slices/cartSlice';
import { toast } from 'react-toastify';

const WishlistPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const { wishlistItems } = useSelector((state) => state.wishlist);
  const { user } = useSelector((state) => state.auth);

  const handleRemoveFromWishlist = async (productId) => {
    try {
      await dispatch(removeFromWishlist(productId)).unwrap();
      toast.success('Removed from wishlist');
    } catch (error) {
      toast.error('Failed to remove from wishlist');
    }
  };

  const handleAddToCart = async (product) => {
    if (!user) {
      toast.error('Please login to add items to cart');
      navigate('/login');
      return;
    }

    try {
      await dispatch(addToCart({
        productId: product._id,
        quantity: 1
      })).unwrap();
      toast.success('Added to cart!');
    } catch (error) {
      toast.error('Failed to add to cart');
    }
  };

  const handleClearWishlist = async () => {
    try {
      await dispatch(clearWishlist()).unwrap();
      toast.success('Wishlist cleared');
    } catch (error) {
      toast.error('Failed to clear wishlist');
    }
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="text-6xl mb-4">💝</div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Your Wishlist is Empty</h2>
          <p className="text-gray-600 mb-6">Save items you love to your wishlist and shop them later!</p>
          <Link
            to="/products"
            className="bg-gradient-to-r from-rose-500 to-fuchsia-500 text-white px-6 py-3 rounded-xl hover:from-fuchsia-500 hover:to-rose-500 transition-all duration-300 transform hover:scale-105 font-bold shadow-lg"
          >
            🛍️ Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 flex items-center">
            💝 My Wishlist
          </h1>
          <p className="text-gray-600 mt-2">{wishlistItems.length} items saved</p>
        </div>
        {wishlistItems.length > 0 && (
          <button
            onClick={handleClearWishlist}
            className="text-rose-600 hover:text-rose-800 font-medium"
          >
            Clear All
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {wishlistItems.map((product) => (
          <div
            key={product._id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 group"
          >
            <div className="relative overflow-hidden">
              <img
                src={product.images?.[0] || 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop'}
                alt={product.name}
                className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500 cursor-pointer"
                onClick={() => navigate(`/products/${product._id}`)}
              />
              <button
                onClick={() => handleRemoveFromWishlist(product._id)}
                className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-rose-500 p-2 rounded-full hover:bg-rose-500 hover:text-white transition-all duration-300 shadow-lg"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
            
            <div className="p-6">
              <h3 
                className="text-xl font-bold text-gray-800 mb-2 cursor-pointer hover:text-rose-600 transition-colors"
                onClick={() => navigate(`/products/${product._id}`)}
              >
                {product.name}
              </h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
              
              <div className="flex justify-between items-center mb-4">
                <span className="text-2xl font-bold bg-gradient-to-r from-rose-600 to-fuchsia-600 bg-clip-text text-transparent">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-rose-500 to-fuchsia-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {product.artisan.name.charAt(0)}
                  </div>
                  <span className="text-gray-600 text-sm font-medium">{product.artisan.name}</span>
                </div>
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={() => handleAddToCart(product)}
                  className="flex-1 bg-gradient-to-r from-rose-500 to-fuchsia-500 text-white py-2 px-4 rounded-xl hover:from-fuchsia-500 hover:to-rose-500 transition-all duration-300 font-semibold"
                >
                  🛒 Add to Cart
                </button>
                <button
                  onClick={() => navigate(`/products/${product._id}`)}
                  className="flex-1 border-2 border-gray-300 text-gray-700 py-2 px-4 rounded-xl hover:bg-gray-50 transition-all duration-300 font-semibold"
                >
                  View
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;