import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

interface ProtectedRouteProps {
  children: ReactNode;
  adminOnly?: boolean;
}

const ProtectedRoute = ({ children, adminOnly }: ProtectedRouteProps) => {
  const { currentUser } = useAuth(); // ✅ yahan `user` ke jagah `currentUser`

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

 if (adminOnly && currentUser.role !== "admin") {
  return <Navigate to="/" replace />;
}


  return <>{children}</>;
};

export default ProtectedRoute;