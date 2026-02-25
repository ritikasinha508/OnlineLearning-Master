import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../index.css";
export default function CourseDetails({ courses }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = courses.find((course) => course._id === id);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }

    // fetch(`http://localhost:5000/api/courses/${id}`)
    //   .then(res => res.json())
    //   .then(data => setCourse(data));
  }, [id, navigate]);

//   if (!course) return <p style={{ textAlign: "center" }}>Loading...</p>;

  return (
    <div className="course-details-container">
      <button className="back-btn" onClick={() => navigate("/courses")}>
        ← Back to Courses
      </button>

      <img
        src={course?.img}
        alt={course?.title}
        className="course-banner"
      />

      <h2>{course?.title}</h2>
      <p className="course-desc">{course?.description}</p>

      {course?.videoUrl && (
        <div className="video-wrapper">
          {/* <iframe
            src={course.videoUrl}
            title="Course Video"
            frameBorder="0"
            allowFullScreen
          ></iframe> */}

          <iframe width="560" height="315" src={course.videoUrl} title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>

        
      )}
    </div>
  );
}
