import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/context/auth-context';

interface ProtectedRouteProps {
    allowedRoles?: ('student' | 'teacher' | 'admin' | 'parent')[];
    children?: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ allowedRoles, children }) => {
    const { user, isAuthenticated } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && user && !allowedRoles.includes(user.role as any)) {
        return <Navigate to="/" replace />; // Or unauthorized page
    }

    return children ? <>{children}</> : <Outlet />;
};

export default ProtectedRoute;
