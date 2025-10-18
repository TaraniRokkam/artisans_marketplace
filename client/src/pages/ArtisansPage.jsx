import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const ArtisansPage = () => {
  const navigate = useNavigate();
  const products = useSelector((state) => state.products.products);
  const [artisans, setArtisans] = useState([]);

  useEffect(() => {
    // Extract unique artisans from products
    const uniqueArtisans = products.reduce((acc, product) => {
      const artisanId = product.artisan._id;
      if (!acc.find(a => a._id === artisanId)) {
        const artisanProducts = products.filter(p => p.artisan._id === artisanId);
        acc.push({
          ...product.artisan,
          productCount: artisanProducts.length,
          totalSales: artisanProducts.reduce((sum, p) => sum + (p.soldCount || 0), 0),
          categories: [...new Set(artisanProducts.map(p => p.category))],
          featuredProduct: artisanProducts.find(p => p.featured) || artisanProducts[0]
        });
      }
      return acc;
    }, []);
    setArtisans(uniqueArtisans);
  }, [products]);

  const handleArtisanClick = (artisanId) => {
    navigate(`/products?artisan=${artisanId}`);
  };

  const handleProductClick = (productId) => {
    navigate(`/products/${productId}`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Meet Our Artisans</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Discover the talented creators behind our unique handcrafted products. 
          Each artisan brings their own story, skills, and passion to create extraordinary pieces.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {artisans.map((artisan) => (
          <div key={artisan._id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
            {/* Artisan Header */}
            <div className="bg-gradient-to-r from-primary-500 to-primary-700 p-6 text-white">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center text-2xl font-bold">
                  {artisan.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-xl font-bold">{artisan.name}</h3>
                  <p className="text-primary-100">{artisan.bio}</p>
                </div>
              </div>
            </div>

            {/* Featured Product */}
            {artisan.featuredProduct && (
              <div className="relative">
                <img
                  src={artisan.featuredProduct.images?.[0] || 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400'}
                  alt={artisan.featuredProduct.name}
                  className="w-full h-48 object-cover cursor-pointer hover:scale-105 transition-transform duration-300"
                  onClick={() => handleProductClick(artisan.featuredProduct._id)}
                />
                <div className="absolute top-2 left-2 bg-primary-600 text-white text-xs px-2 py-1 rounded-full">
                  Featured
                </div>
                <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white text-sm px-2 py-1 rounded">
                  ₹{artisan.featuredProduct.price.toLocaleString('en-IN')}
                </div>
              </div>
            )}

            {/* Artisan Stats */}
            <div className="p-6">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600">{artisan.productCount}</div>
                  <div className="text-sm text-gray-600">Products</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600">{artisan.totalSales}</div>
                  <div className="text-sm text-gray-600">Sales</div>
                </div>
              </div>

              {/* Categories */}
              <div className="mb-4">
                <h4 className="text-sm font-semibold text-gray-700 mb-2">Specializes in:</h4>
                <div className="flex flex-wrap gap-1">
                  {artisan.categories.map((category) => (
                    <span
                      key={category}
                      className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full"
                    >
                      {category}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => handleArtisanClick(artisan._id)}
                className="w-full bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 transition duration-300"
              >
                View All Products
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Call to Action */}
      <div className="mt-16 bg-gray-50 rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Become an Artisan</h2>
        <p className="text-gray-600 mb-6">
          Join our community of talented creators and share your handcrafted products with the world.
        </p>
        <button
          onClick={() => navigate('/register')}
          className="bg-primary-600 text-white px-6 py-3 rounded-md hover:bg-primary-700 transition duration-300"
        >
          Join as Artisan
        </button>
      </div>
    </div>
  );
};

export default ArtisansPage;