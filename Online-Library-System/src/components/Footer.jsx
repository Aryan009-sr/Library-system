import React from "react";

const Footer = () => {
    return (
        <footer className="bg-gray-800 text-white p-4 mt-auto text-center">
            <p>&copy; {new Date().getFullYear()} Online Library System. All rights reserved. </p>
            <p className="text-sm mt-2">
                <a
                    href="https://github.com/Aryan009-sr/Library-system.git"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-200 transition-colors duration-200"
                >
                    View on GitHub
                </a>
            </p>
        </footer>
    );
};

export default Footer;
// This component defines the footer of the online library system, displaying a copyright notice with the current year. It uses Tailwind CSS for styling and ensures that the footer is always at the bottom of the page.