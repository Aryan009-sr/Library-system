  import React, { useState } from 'react';
  import { useNavigate } from 'react-router-dom';
  import { useDispatch, useSelector } from 'react-redux';
  import { addBook } from '../store/booksSlice';

  const AddBookPage = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const books = useSelector((state) => state.books.books);
    const newId = books.length + 1;

    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('');
    const [rating, setRating] = useState('');

    const handleSubmit = (e) => {
      e.preventDefault();

      // Log the current state for debugging purposes
      console.log('Current form state:', { title, author, description, category, rating });

      if (!title || !author || !description || !category || !rating) {
        alert('Please fill out all fields.');
        return;
      }
      
      const newBook = {
        id: newId,
        title,
        author,
        description,
        category,
        rating: parseFloat(rating),
        isPopular: false,
        isNew: true,
      };
      
      dispatch(addBook(newBook));
      navigate('/books');
    };

    return (
      <div className="p-8 bg-white rounded-xl shadow-lg max-w-2xl mx-auto my-10">
        <h1 className="text-4xl font-bold text-center mb-8">Add a New Book</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col">
            <label htmlFor="title" className="text-lg font-medium mb-1">Title</label>
            <input
              type="text"
              id="title"
              value={title} // Correctly bound to the state
              onChange={(e) => setTitle(e.target.value)} // Correctly updates the state
              className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="author" className="text-lg font-medium mb-1">Author</label>
            <input
              type="text"
              id="author"
              value={author} // Correctly bound to the state
              onChange={(e) => setAuthor(e.target.value)} // Correctly updates the state
              className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="description" className="text-lg font-medium mb-1">Description</label>
            <textarea
              id="description"
              value={description} // Correctly bound to the state
              onChange={(e) => setDescription(e.target.value)} // Correctly updates the state
              rows="4"
              className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>
          <div className="flex flex-col">
            <label htmlFor="category" className="text-lg font-medium mb-1">Category</label>
            <input
              type="text"
              id="category"
              value={category} // Correctly bound to the state
              onChange={(e) => setCategory(e.target.value)} // Correctly updates the state
              className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="rating" className="text-lg font-medium mb-1">Rating (1-5)</label>
            <input
              type="number"
              id="rating"
              value={rating} // Correctly bound to the state
              onChange={(e) => setRating(e.target.value)} // Correctly updates the state
              min="1"
              max="5"
              step="0.1"
              className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            type="submit"
            className="mt-4 py-3 px-6 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-colors duration-200"
          >
            Add Book
          </button>
        </form>
      </div>
    );
  };

  export default AddBookPage;