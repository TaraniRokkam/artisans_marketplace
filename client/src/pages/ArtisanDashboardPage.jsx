import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const ArtisanDashboardPage = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const products = useSelector((state) => state.products.products);
  
  // For demo purposes, show Emma Johnson's products for any artisan login
  const myProducts = products.filter(p => p.artisan.name === 'Emma Johnson');
  const totalSales = myProducts.reduce((sum, p) => sum + (p.soldCount || 0), 0);
  const totalRevenue = myProducts.reduce((sum, p) => sum + (p.price * (p.soldCount || 0)), 0);
  const avgRating = 4.8;
  const pendingOrders = 5;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Artisan Dashboard</h1>
      
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-rose-500 via-fuchsia-500 to-indigo-500 text-white rounded-2xl p-8 mb-8 shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2">Welcome back, {user?.name}! 👨‍🎨</h2>
            <p className="text-rose-100 text-lg">Manage your artisan business and track your success</p>
          </div>
          <div className="text-6xl opacity-20">🎨</div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-6 rounded-2xl shadow-lg border border-blue-200 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-600">Total Products</h3>
              <p className="text-3xl font-bold text-indigo-600">{myProducts.length}</p>
            </div>
            <div className="text-3xl">📦</div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-2xl shadow-lg border border-green-200 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-600">Total Sales</h3>
              <p className="text-3xl font-bold text-emerald-600">{totalSales}</p>
            </div>
            <div className="text-3xl">📈</div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-violet-100 p-6 rounded-2xl shadow-lg border border-purple-200 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-600">Revenue</h3>
              <p className="text-3xl font-bold text-violet-600">₹{totalRevenue.toLocaleString('en-IN')}</p>
            </div>
            <div className="text-3xl">💰</div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-yellow-50 to-amber-100 p-6 rounded-2xl shadow-lg border border-yellow-200 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-600">Avg. Rating</h3>
              <p className="text-3xl font-bold text-amber-600">{avgRating} ⭐</p>
            </div>
            <div className="text-3xl">🏆</div>
          </div>
        </div>
      </div>
      
      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <button 
          onClick={() => navigate('/artisan/add-product')}
          className="bg-gradient-to-r from-rose-500 to-fuchsia-500 text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
        >
          <div className="text-3xl mb-2">➕</div>
          <h3 className="font-bold text-lg">Add Product</h3>
          <p className="text-rose-100 text-sm">Create new listing</p>
        </button>
        <button className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
          <div className="text-3xl mb-2">📋</div>
          <h3 className="font-bold text-lg">Orders ({pendingOrders})</h3>
          <p className="text-emerald-100 text-sm">Manage orders</p>
        </button>
        <button className="bg-gradient-to-r from-violet-500 to-purple-500 text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
          <div className="text-3xl mb-2">📊</div>
          <h3 className="font-bold text-lg">Analytics</h3>
          <p className="text-violet-100 text-sm">View insights</p>
        </button>
      </div>

      {/* My Products */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center">
              🛍️ My Products
            </h2>
            <button 
              onClick={() => navigate('/artisan/add-product')}
              className="bg-gradient-to-r from-rose-500 to-fuchsia-500 text-white px-6 py-3 rounded-xl hover:from-fuchsia-500 hover:to-rose-500 transition-all duration-300 transform hover:scale-105 shadow-lg font-bold"
            >
              ➕ Add Product
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stock</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sales</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {myProducts.length > 0 ? myProducts.map((product) => (
                <tr key={product._id}>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-10 h-10 rounded-md object-cover mr-3"
                      />
                      <div>
                        <div className="font-medium">{product.name}</div>
                        <div className="text-sm text-gray-500">{product.category}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">₹{product.price.toLocaleString('en-IN')}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                      product.stock > 10 ? 'bg-emerald-100 text-emerald-700' :
                      product.stock > 0 ? 'bg-amber-100 text-amber-700' :
                      'bg-rose-100 text-rose-700'
                    }`}>
                      {product.stock} left
                    </span>
                  </td>
                  <td className="px-6 py-4">{product.soldCount || 0}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 text-xs font-semibold rounded-full bg-emerald-100 text-emerald-700">
                      ✅ Active
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-indigo-600 hover:text-indigo-800 mr-3 font-medium">✏️ Edit</button>
                    <button className="text-rose-600 hover:text-rose-800 font-medium">🗑️ Delete</button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                    <div className="text-4xl mb-2">📦</div>
                    <p>No products yet. Click "Add Product" to get started!</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ArtisanDashboardPage;