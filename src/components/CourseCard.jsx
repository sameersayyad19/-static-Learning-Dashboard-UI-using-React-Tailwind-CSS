import React from 'react';

function CourseCard({ title, onClick }) {
  return (
    <div
      className="bg-gray-100 p-4 rounded hover:bg-blue-200 cursor-pointer transition"
      onClick={onClick}
    >
      <h2 className="text-md font-semibold text-gray-800">{title}</h2>
    </div>
  );
}

export default CourseCard;
