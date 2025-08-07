//This component serves as the 404 "page not found " Page
import React from "react";
import {Link} from 'react-router-dom';

const NotFoundPage = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] text-center">
            <h1 className="text-6xl font-extrabold text-gray-800">404</h1>
            <p className="text-2xl font-semibold text-gray-660 mt-4">Page Not Found</p>
            <p className="text-lg text-gray-500 mt-2">The page you're looking for doesn't exist.</p>
            <Link to="/" className="mt-8 py-3 px-8 bg-blue-500 text-white font-bold rounded-lg hover:bg-blue-600 transition-colors duration-200">
                Go to Home
            </Link>
        </div>
    );
};

export default NotFoundPage;