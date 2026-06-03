import React from 'react';
import { Navigate, useLocation, Outlet } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';

interface ProtectedRouteProps {
  allowedRoles?: ('user' | 'admin' | 'consultant')[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ allowedRoles }) => {
  const { isAuthenticated, user, isLoading } = useAppSelector((state) => state.auth);
  const location = useLocation();

  // If session retrieval checks are still executing, show a premium loading backdrop
  if (isLoading) {
    return (
      <Box
        className="flex-center"
        sx={{
          minHeight: '100vh',
          backgroundColor: 'background.default',
        }}
      >
        <CircularProgress color="primary" size={50} thickness={4} />
      </Box>
    );
  }

  // Redirect to login if user is not authenticated
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Check role eligibility if restrictions are configured
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Redirect unauthorized users back to the student dashboard safely
    return <Navigate to="/dashboard" replace />;
  }

  // Render sub-routes if all checks pass
  return <Outlet />;
};
