import React from 'react';

function CourseDetails({ title, description }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-blue-300">
      <h3 className="text-xl font-bold mb-2 text-blue-700">{title}</h3>
      <p className="mb-4 text-gray-700">{description}</p>
      <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
        Start Quiz
      </button>
    </div>
  );
}

export default CourseDetails;
