import React, { useState } from 'react';
import CourseCard from '../components/CourseCard';
import CourseDetails from '../components/CourseDetails';

const courses = [
  { id: 1, title: 'React Basics', description: 'Learn the fundamentals of React.' },
  { id: 2, title: 'Tailwind CSS', description: 'Style your apps with utility-first CSS.' },
  { id: 3, title: 'JavaScript Essentials', description: 'Master core JS concepts.' },
];

function Dashboard() {
  const [selectedCourse, setSelectedCourse] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 to-teal-100 p-6 flex text-gray-800">





      {/* Sidebar */}
      <div className="w-1/4 bg-white rounded-lg shadow-md p-4">
        <h1 className="text-2xl font-bold mb-6 text-blue-700">Learning Dashboard</h1>
        <div className="space-y-4">
          {courses.map(course => (
            <CourseCard
              key={course.id}
              title={course.title}
              onClick={() => setSelectedCourse(course)}
            />
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="w-3/4 p-6">
        {selectedCourse ? (
          <CourseDetails
            title={selectedCourse.title}
            description={selectedCourse.description}
          />
        ) : (
          <div className="text-gray-600 text-lg">Select a course to view details.</div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
