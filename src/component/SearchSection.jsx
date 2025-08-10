import React, { useState, useEffect } from "react";
import Database from "../Data/Database";

const SearchSection = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [books, setBooks] = useState([]);

  useEffect(() => {
    async function fetchBooks() {
      const data = await Database.Books.findAll({
        category: "featured",
        limit: 8,
      });
      setBooks(data);
    }
    fetchBooks();
  }, []);

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <section className="max-w-7xl mx-auto py-6 bg-gray-100">
        <div className="w-full max-w-xl mx-auto px-4">
          <input
            type="text"
            placeholder="Book Name / Class / Subject"
            className="w-full px-5 py-3 rounded-[12px] border-2 border-gray-300 bg-white 
            focus:outline-none focus:ring-2 focus:ring-teal-500 transition duration-200"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex items-center justify-center mt-8 gap-4 flex-wrap">
          <button className="py-2 px-6 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200 transition duration-200">
            HSC (Class 11-12)
          </button>
          <button className="py-2 px-6 rounded-full bg-[#DFF1EC] text-green-600 hover:bg-green-200 transition duration-200">
            Honours
          </button>
          <button className="py-2 px-6 rounded-full bg-purple-100 text-purple-600 hover:bg-purple-200 transition duration-200">
            Degree
          </button>
          <button className="py-2 px-6 rounded-full bg-gray-200 text-gray-600 hover:bg-gray-300 transition duration-200">
            Popular
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6 px-4">
          {filteredBooks.length > 0 ? (
            filteredBooks.map((book) => (
              <div
                key={book.id}
                className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition duration-200"
              >
                <img
                  src={book.image}
                  alt={book.title}
                  className="w-full aspect-[16/18] object-cover rounded-md mb-3"
                />
                <h3 className="text-lg font-semibold text-gray-800">
                  {book.title}
                </h3>
                <p className="text-gray-600">Price: {book.price}<strong className="text-2xl">৳</strong></p>
                <button className="mt-3 w-full bg-teal-500 text-white py-2 rounded-md hover:bg-teal-600 transition duration-200">
                  Add to Cart
                </button>
              </div>
            ))
          ) : (
            <div className="text-center text-gray-500 col-span-full">
              No books found.
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default SearchSection;
