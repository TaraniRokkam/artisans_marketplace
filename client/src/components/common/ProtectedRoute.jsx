import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ProtectedRoute = ({ children, requireArtisan = false }) => {
  const { user, isLoading } = useSelector((state) => state.auth);

  // If auth is still loading, show loading spinner
  if (isLoading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  // If not authenticated, redirect to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // If route requires artisan role but user is not an artisan
  if (requireArtisan && user.role !== 'artisan') {
    return <Navigate to="/" replace />;
  }

  // If all checks pass, render the children
  return children;
};

export default ProtectedRoute;