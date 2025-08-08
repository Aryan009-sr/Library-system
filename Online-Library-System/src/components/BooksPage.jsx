import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useSelector } from 'react-redux';

const BooksPage = () => {
  const books = useSelector((state) => state.books.books);
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredBooks, setFilteredBooks] = useState(books);
  const categories = [...new Set(books.map(book => book.category))];

  useEffect(() => {
    const category = searchParams.get('category');
    let tempBooks = books;

    if (category) {
      tempBooks = tempBooks.filter(book => book.category === category);
    }

    if (searchTerm) {
      tempBooks = tempBooks.filter(book =>
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredBooks(tempBooks);
  }, [books, searchTerm, searchParams]);

  return (
    <div className="books-page">
      <h1 className="text-4xl font-bold text-center my-8">All Books</h1>
      <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
        <div className="flex gap-2 flex-wrap">
          {categories.map(category => (
            <Link 
              to={`/books?category=${category}`} 
              key={category} 
              className="py-2 px-4 rounded-full bg-gray-200  text-gray-700 font-semibold hover:bg-gray-300 transition-colors duration-200"
            >
              {category}
            </Link>
          ))}
          <Link to="/books" className="py-2 px-4 rounded-full bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition-colors duration-200">
            All
          </Link>
        </div>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search by title or author..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="p-2 border border-gray-300 rounded-lg w-full max-w-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredBooks.length > 0 ? (
          filteredBooks.map(book => (
            <div key={book.id} className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300">
              <Link to={`/books/${book.id}`}> {/* Corrected Link path */}
                <img src={book.imageUrl} alt="" className='w-full h-50 object-contain rounded-md mb-4'/>
                <h3 className="text-xl font-bold text-blue-600 text-center mb-1">{book.title}</h3>
                <p className="text-gray-500 text-center">by {book.author}</p>
                <p className='text-gray-500 text-center mt-7'> {book.description}</p>
              </Link>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-lg text-gray-500">No books found matching your criteria.</p>
        )}
      </div>
    </div>
  );
};

export default BooksPage;