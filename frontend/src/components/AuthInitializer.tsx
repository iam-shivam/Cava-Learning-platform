import React, { useEffect, useState } from 'react';
import { useAppDispatch } from '../store/hooks';
import { setCredentials, logOut, setLoading } from '../store/slices/authSlice';
import { api } from '../utils/api';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';

export const AuthInitializer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const dispatch = useAppDispatch();
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        // Dynamic POST request to verify if secure refresh cookies are already present
        const response = await api.post('/auth/refresh');
        const { user, accessToken } = response.data;
        
        // Populate Redux memory state
        dispatch(setCredentials({ user, accessToken }));
      } catch (error) {
        // Silently mark as logged out if no cookie exists or expired
        dispatch(logOut());
      } finally {
        dispatch(setLoading(false));
        setInitialized(true);
      }
    };

    initializeAuth();
  }, [dispatch]);

  if (!initialized) {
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

  return <>{children}</>;
};
