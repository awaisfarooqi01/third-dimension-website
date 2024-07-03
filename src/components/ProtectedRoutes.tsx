import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useContext } from 'react';
import { UserContext } from '../context/UserContextProvider';

const ProtectedRoute: React.FC = () => {
  const { userState } = useContext(UserContext);

  return userState.user ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoute;
