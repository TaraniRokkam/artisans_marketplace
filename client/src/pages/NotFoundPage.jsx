import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-primary-600">404</h1>
        </div>
        
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Page Not Found</h2>
          <p className="text-gray-600 text-lg">
            Sorry, we couldn't find the page you're looking for.
          </p>
        </div>
        
        <div className="space-x-4">
          <Link
            to="/"
            className="inline-block bg-primary-600 text-white px-6 py-3 rounded-md hover:bg-primary-700 transition duration-300"
          >
            Go Home
          </Link>
          <Link
            to="/products"
            className="inline-block border border-primary-600 text-primary-600 px-6 py-3 rounded-md hover:bg-primary-50 transition duration-300"
          >
            Browse Products
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;