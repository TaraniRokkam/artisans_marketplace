import React from 'react';
import { useNavigate } from 'react-router-dom';

const OrdersPage = () => {
  const navigate = useNavigate();
  
  const mockOrders = [
    {
      _id: '1',
      orderNumber: 'ORD-2024-001',
      date: '2024-01-15',
      status: 'Delivered',
      total: 8999,
      items: [
        { name: 'Handcrafted Ceramic Mug', quantity: 2, price: 1999 },
        { name: 'Wooden Cutting Board', quantity: 1, price: 4999 }
      ]
    },
    {
      _id: '2',
      orderNumber: 'ORD-2024-002',
      date: '2024-01-20',
      status: 'Shipped',
      total: 3699,
      items: [
        { name: 'Handmade Silver Earrings', quantity: 1, price: 3699 }
      ]
    },
    {
      _id: '3',
      orderNumber: 'ORD-2024-003',
      date: '2024-01-22',
      status: 'Processing',
      total: 7499,
      items: [
        { name: 'Hand-woven Wall Hanging', quantity: 1, price: 7499 }
      ]
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered': return 'text-green-600 bg-green-100';
      case 'Shipped': return 'text-blue-600 bg-blue-100';
      case 'Processing': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">My Orders</h1>
      
      <div className="space-y-4">
        {mockOrders.map((order) => (
          <div key={order._id} className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold">{order.orderNumber}</h3>
                <p className="text-gray-600">Placed on {new Date(order.date).toLocaleDateString()}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                {order.status}
              </span>
            </div>
            
            <div className="space-y-2 mb-4">
              {order.items.map((item, index) => (
                <div key={index} className="flex justify-between">
                  <span>{item.name} x {item.quantity}</span>
                  <span>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>
            
            <div className="flex justify-between items-center pt-4 border-t">
              <span className="font-semibold">Total: ₹{order.total.toLocaleString('en-IN')}</span>
              <button
                onClick={() => navigate(`/orders/${order._id}`)}
                className="text-primary-600 hover:text-primary-800"
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrdersPage;