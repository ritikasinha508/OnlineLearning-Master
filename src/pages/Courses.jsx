import { useEffect, useState } from "react";
import "../index.css";
import { useNavigate } from "react-router-dom";

export default function Courses({ courses }) {
  const navigate = useNavigate();

  

  useEffect(() => {
    // fetch("http://localhost:5000/api/courses")
    //   .then(res => res.json())
    //   .then(data => setCourses(data));
  }, []);

  return (
    <div className="course-container">
      <h2>Available Courses</h2>

      <div className="course-grid">
        {courses.map((course) => (
          <div className="course-card" key={course._id}>
            <img
              src={course?.img}
              alt={course.title}
              className="course-image"
            />

            <div className="course-content">
              <h3>{course.title}</h3>
              <p>{course.description.substring(0, 101) + "..."}</p>

              <button
                className="course-btn"
                onClick={() => navigate(`/courses/${course._id}`)}
              >
                Open Course
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
