import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const HomePage = () => {
  const books = useSelector((state) => state.books.books);
  const popularBooks = books.filter(book => book.isPopular);
  const newBooks = books.filter(book => book.isNew);
  const categories = [...new Set(books.map(book => book.category))];

  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold my-8">Welcome to the Online Library</h1>
      <p className="text-lg text-gray-600 mb-10">A simple, yet powerful, platform to manage your book collection.</p>

      <section className="mb-12">
        <h2 className="text-3xl font-semibold mb-4">Book Categories</h2>
        <div className="flex justify-center gap-4 flex-wrap">
          {categories.map(category => (
            <Link
              to={`/books?category=${category}`}
              key={category}
              className="bg-blue-500 text-white py-2 px-6 rounded-full font-bold hover:bg-blue-600 transition-colors duration-200"
            >
              {category}
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-semibold mb-6">Popular Books</h2>
        <div className="flex justify-center gap-6 flex-wrap">
          {popularBooks.map(book => (
            <div key={book.id} className="w-64 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
              <Link to={`/books/${book.id}`}> {/* Corrected Link path */}
                <img src={book.imageUrl} alt="" className='w-full h-50 object-contain rounded-md mb-4' />
                <h3 className="text-xl font-bold text-blue-600 mb-2">{book.title}</h3>
                <p className="text-gray-500">by {book.author}</p>
                <p className='text-gray-500 text-center mt-7'> {book.description}</p>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-semibold mb-6">New Arrivals</h2>
        <div className="flex justify-center gap-6 flex-wrap">
          {newBooks.map(book => (
            <div key={book.id} className="w-64 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
              <Link to={`/books/${book.id}`}> {/* Corrected Link path */}
                <img src={book.imageUrl} alt="" className='w-full h-50 object-contain rounded-md mb-4' />
                <h3 className="text-xl font-bold text-blue-600 mb-2">{book.title}</h3>
                <p className="text-gray-500">by {book.author}</p>
                <p className='text-gray-500 text-center mt-7'> {book.description}</p>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;