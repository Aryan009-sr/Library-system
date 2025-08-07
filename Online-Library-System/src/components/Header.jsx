import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
    return (
        <header className="bg-gray-800 text-white p-5 flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold">Online Library</Link>
            <nav>
                <ul className="flex space-x-6">
                    <li><Link to="/" className="hover:text-gray-400 transition-colors duration-200">Home</Link></li>
                    <li><Link to="/books" className="hover:text-gray-400 transition-colors duration-200">All Books</Link></li>
                    <li><Link to="/Add-book" className="hover:text-gray-400 transition-colors duration-200">Add Book</Link></li>
                </ul>
            </nav>
        </header>
    )
}

export default Header;
// This component defines the header of the online library system, including navigation links to Home, All Books, and Add Book pages. It uses React Router's Link component for navigation and applies some basic styling with Tailwind CSS classes.