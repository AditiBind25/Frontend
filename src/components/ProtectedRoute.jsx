import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRole }) => {
    const location = useLocation();
    const token = localStorage.getItem('token');
    const userString = localStorage.getItem('user');

    if (!token || !userString) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    try {
        const user = JSON.parse(userString);
        if (allowedRole && user.role !== allowedRole) {
            // If role doesn't match, redirect to their own dashboard or home
            const dashboardPath = user.role === 'admin' ? '/admin/dashboard' :
                user.role === 'student' ? '/student/dashboard' :
                    user.role === 'company' ? '/company/dashboard' : '/';
            return <Navigate to={dashboardPath} replace />;
        }
    } catch (e) {
        localStorage.clear();
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default ProtectedRoute;
