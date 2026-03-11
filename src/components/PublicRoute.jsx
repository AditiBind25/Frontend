import React from 'react';
import { Navigate } from 'react-router-dom';

const PublicRoute = ({ children }) => {
    const token = localStorage.getItem('token');
    const userString = localStorage.getItem('user');

    if (token && userString) {
        try {
            const user = JSON.parse(userString);
            const dashboardPath = user.role === 'admin' ? '/admin/dashboard' :
                user.role === 'student' ? '/student/dashboard' :
                    user.role === 'company' ? '/company/dashboard' : '/';
            return <Navigate to={dashboardPath} replace />;
        } catch (e) {
            localStorage.clear();
        }
    }

    return children;
};

export default PublicRoute;
