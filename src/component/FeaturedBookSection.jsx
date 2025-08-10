import React, { useState, useEffect } from "react";
import Database from "../Data/Database";

const FeaturedBookSection = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBooks() {
      const category = "featured";
      const data = await Database.Books.findAll({ category, limit: 8 });
      setBooks(data);
      setLoading(false);
    }
    fetchBooks();
  }, []);

  return (
    <BookPageLayout>
      {loading ? <BookListLoading /> : <BookList books={books} />}
    </BookPageLayout>
  );
};

function BookList({ books }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4">
      {books.map((book) => (
        <div
          key={book.id}
          className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition duration-200"
        >
          <img
            src={book.image}
            alt={book.title}
            className="w-full h-48 object-cover rounded-md mb-3"
          />
          <h3 className="text-lg font-semibold text-gray-800">{book.title}</h3>
          <p className="text-gray-600">Price: ৳{book.price}</p>
          <button className="mt-3 w-full bg-teal-500 text-white py-2 rounded-md hover:bg-teal-600 transition duration-200">
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}


function BookPageLayout({ children }) {
  return (
    <div className="max-w-7xl mx-auto py-6"></div>
  );
}


function BookListLoading() {
  return <div className="text-center text-gray-500">Loading Books...</div>;
}

export default FeaturedBookSection;