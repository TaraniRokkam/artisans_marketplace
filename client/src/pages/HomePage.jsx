import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { selectTopSellingByCategory } from '../store/slices/productSlice';

const HomePage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { featuredProducts, loading } = useSelector((state) => state.products);
  const topSellingByCategory = useSelector(selectTopSellingByCategory);

  // No need to fetch featured products as they're already in the state
  // useEffect(() => {
  //   dispatch(getFeaturedProducts());
  // }, [dispatch]);
  
  const handleProductClick = (productId) => {
    navigate(`/products/${productId}`);
  };
  
  const handleCategoryClick = (category) => {
    navigate(`/products?category=${category}`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-16">
        <div className="relative bg-gradient-to-br from-rose-400 via-fuchsia-500 to-indigo-500 text-white rounded-2xl p-12 shadow-2xl overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-5 rounded-full -ml-24 -mb-24"></div>
          <div className="relative z-10">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Discover Unique
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400">
                Handcrafted Products
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-purple-100 max-w-2xl">
              Support local artisans and find one-of-a-kind treasures crafted with passion
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => navigate('/products')}
                className="bg-white text-primary-700 font-bold py-4 px-8 rounded-xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                🛍️ Shop Now
              </button>
              <button 
                onClick={() => navigate('/artisans')}
                className="border-2 border-white text-white font-bold py-4 px-8 rounded-xl hover:bg-white hover:text-primary-700 transition-all duration-300 transform hover:scale-105"
              >
                👨‍🎨 Meet Artisans
              </button>
            </div>
          </div>
        </div>
      </section>
      
      <section className="mb-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-gray-800">Shop by Category</h2>
          <p className="text-xl text-gray-600">Explore our curated collection of handcrafted items</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {[
            { name: 'Jewelry', icon: '💍', color: 'from-rose-400 to-pink-500', hover: 'hover:from-rose-500 hover:to-pink-600' },
            { name: 'Pottery', icon: '🏺', color: 'from-orange-400 to-red-500', hover: 'hover:from-orange-500 hover:to-red-600' },
            { name: 'Textiles', icon: '🧵', color: 'from-cyan-400 to-blue-500', hover: 'hover:from-cyan-500 hover:to-blue-600' },
            { name: 'Woodworking', icon: '🪵', color: 'from-amber-400 to-yellow-500', hover: 'hover:from-amber-500 hover:to-yellow-600' },
            { name: 'Art', icon: '🎨', color: 'from-violet-400 to-purple-500', hover: 'hover:from-violet-500 hover:to-purple-600' },
            { name: 'Home Decor', icon: '🏠', color: 'from-emerald-400 to-teal-500', hover: 'hover:from-emerald-500 hover:to-teal-600' },
          ].map((category) => (
            <div 
              key={category.name}
              className={`bg-gradient-to-br ${category.color} ${category.hover} text-white rounded-2xl p-6 text-center cursor-pointer transform hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-2xl`}
              onClick={() => handleCategoryClick(category.name)}
            >
              <div className="text-4xl mb-3 filter drop-shadow-lg">{category.icon}</div>
              <h3 className="font-bold text-white drop-shadow">{category.name}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Top Selling Products</h2>
        {loading ? (
          <div className="flex justify-center">
            <p>Loading top selling products...</p>
          </div>
        ) : (
          <div className="space-y-8">
            {topSellingByCategory && topSellingByCategory.length > 0 ? (
              topSellingByCategory.map((categoryGroup) => (
                <div key={categoryGroup.category} className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-2xl font-semibold text-gray-800">{categoryGroup.category}</h3>
                    <button 
                      onClick={() => handleCategoryClick(categoryGroup.category)}
                      className="text-primary-600 hover:text-primary-800 text-sm font-medium flex items-center"
                    >
                      View All
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {categoryGroup.products.map((product) => (
                      <div 
                        key={product._id} 
                        className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 cursor-pointer group transform hover:-translate-y-2"
                        onClick={() => handleProductClick(product._id)}
                      >
                        <div className="relative overflow-hidden">
                          <img 
                            src={product.images && product.images.length > 0 ? product.images[0] : 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop'} 
                            alt={product.name} 
                            className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                          <div className="absolute top-3 right-3 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                            🔥 Best Seller
                          </div>
                          <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-semibold px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            {product.soldCount} sold
                          </div>
                        </div>
                        <div className="p-6">
                          <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-primary-600 transition-colors">{product.name}</h3>
                          <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                          <div className="flex justify-between items-center">
                            <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">₹{product.price.toLocaleString('en-IN')}</span>
                            <div className="flex items-center space-x-2">
                              <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                                {product.artisan.name.charAt(0)}
                              </div>
                              <span className="text-gray-600 text-sm font-medium">{product.artisan.name}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <p>No top selling products available</p>
            )}
          </div>
        )}
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Featured Products</h2>
        {loading ? (
          <div className="flex justify-center">
            <p>Loading featured products...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featuredProducts && featuredProducts.length > 0 ? (
              featuredProducts.map((product) => (
                <div 
                  key={product._id} 
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer"
                  onClick={() => handleProductClick(product._id)}
                >
                  <img 
                    src={product.images && product.images.length > 0 ? product.images[0] : 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop'} 
                    alt={product.name} 
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">{product.name}</h3>
                    <p className="text-gray-600 text-sm mb-2 line-clamp-2">{product.description}</p>
                    <div className="flex justify-between items-center mt-4">
                      <span className="text-primary-700 font-bold">₹{product.price.toLocaleString('en-IN')}</span>
                      <span className="text-gray-600 text-sm">{product.artisanName || 'Artisan'}</span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p>No featured products available</p>
            )}
          </div>
        )}
      </section>

      <section className="mb-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-gray-800">Why Choose Us</h2>
          <p className="text-xl text-gray-600">Experience the difference of authentic craftsmanship</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gradient-to-br from-rose-50 to-pink-100 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-rose-200">
            <div className="text-4xl mb-4">🤝</div>
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">Support Local Artisans</h3>
            <p className="text-gray-700 leading-relaxed">Every purchase directly supports independent artisans and their communities, preserving traditional crafts.</p>
          </div>
          <div className="bg-gradient-to-br from-violet-50 to-purple-100 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-violet-200">
            <div className="text-4xl mb-4">✨</div>
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">Unique Handcrafted Items</h3>
            <p className="text-gray-700 leading-relaxed">Find one-of-a-kind products that aren't available in regular stores, each with its own story.</p>
          </div>
          <div className="bg-gradient-to-br from-emerald-50 to-teal-100 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-emerald-200">
            <div className="text-4xl mb-4">🏆</div>
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">Quality Guaranteed</h3>
            <p className="text-gray-700 leading-relaxed">All products are carefully reviewed to ensure exceptional quality and craftsmanship you can trust.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;