import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaQuoteLeft, FaArrowLeft, FaArrowRight } from 'react-icons/fa';

const Reviews = () => {
  const [data, setData] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Fetch data
  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get('/data.json');
      setData(res.data);
    };
    fetchData();
  }, []);

  // Handle next & previous
  const handlePrev = () => {
    setCurrentIndex(prevIndex =>
      prevIndex === 0 ? data.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex(prevIndex =>
      prevIndex === data.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <div className="flex flex-col items-center justify-center px-4 py-8 min-h-[400px]">
      {/* Review Card */}
      {data.length > 0 && (
        <div className="bg-white shadow-xl p-8 rounded-2xl max-w-xl text-center relative transition-all duration-300">
          <FaQuoteLeft className="text-teal-500 text-3xl mb-4" />

          <p className="text-gray-700 text-lg mb-6">
            {data[currentIndex].comment}
          </p>

          <hr className="border-dashed border-t border-gray-300 mb-4" />

          <div className="flex items-center gap-4 justify-center">
            <div className="w-10 h-10 rounded-full bg-teal-700"></div>
            <div>
              <h4 className="text-lg font-bold text-gray-800">
                {data[currentIndex].username}
              </h4>
              <p className="text-sm text-gray-500">
                {data[currentIndex].designation || 'Customer'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 mt-6">
        <button
          onClick={handlePrev}
          className="bg-white border p-3 rounded-full shadow hover:bg-gray-100 transition"
        >
          <FaArrowLeft className="text-gray-700" />
        </button>

        {/* Dots */}
        <div className="flex gap-2">
          {data.map((_, idx) => (
            <span
              key={idx}
              className={`w-3 h-3 rounded-full ${
                idx === currentIndex ? 'bg-teal-500' : 'bg-gray-300'
              }`}
            ></span>
          ))}
        </div>

        <button
          onClick={handleNext}
          className="bg-lime-300 p-3 rounded-full shadow hover:bg-lime-400 transition"
        >
          <FaArrowRight className="text-gray-900" />
        </button>
      </div>
    </div>
  );
};

export default Reviews;
