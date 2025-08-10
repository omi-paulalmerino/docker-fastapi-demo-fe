import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

interface PrivateRouteProps {
  children: JSX.Element;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
  const auth = useContext(AuthContext);

  if (auth?.loading) {
    return <div className="container mt-5">Checking authentication...</div>;
  }

  if (!auth?.user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default PrivateRoute;
