import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const BookDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  // Get books from Redux store instead of props
  const books = useSelector((state) => state.books.books);

  const book = books.find(b => b.id === parseInt(id));

  if (!book) {
    return (
      <div className="flex flex-col items-center justify-center p-8">
        <h1 className="text-4xl font-bold text-gray-700">Book Not Found</h1>
        <button onClick={() => navigate('/books')} className="mt-6 py-2 px-6 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors duration-200">
          Go Back to All Books
        </button>
      </div>
    );
  }

  return (
    <div className="p-8 bg-white rounded-xl shadow-lg max-w-2xl mx-auto my-10 border-4">
      <img src={book.imageUrl} className='w-full h-80 object-contain rounded-md mb-4'/>
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-2">{book.title}</h1>
      <h2 className="text-2xl font-medium text-center text-gray-600 mb-4">by {book.author}</h2>
      <p className="text-lg text-gray-700 leading-relaxed text-center mb-6">{book.description}</p>
      <div className="flex justify-around items-center text-gray-500">
        <span>Category: <span className="font-semibold text-gray-800">{book.category}</span></span>
        <span>Rating: <span className="font-semibold text-gray-800">{book.rating} / 5</span></span> {/* New line */} 
        <span>ID: <span className="font-semibold text-gray-800">{book.id}</span></span>
      </div>
      <div className='flex justify-center mb-8'>
        <button onClick={() => navigate('/books')} className="mt-8 py-2 px-6 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors duration-200 ">
        Go Back
      </button>
      </div>
      
    </div>
  );
};

export default BookDetailsPage;