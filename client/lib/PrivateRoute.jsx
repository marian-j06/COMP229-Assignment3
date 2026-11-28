import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import auth from "./auth-helper";

// Protects a page: if you are NOT signed in, it sends you to the Sign In page
const PrivateRoute = ({ children, ...rest }) => {
  const location = useLocation();

  return auth.isAuthenticated() ? (
    children
  ) : (
    <Navigate to="/signin" state={{ from: location }} replace />
  );
};

export default PrivateRoute;