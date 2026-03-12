import React, { useState } from "react";
import "../style/StudyRoom.css"; // make sure to import the new CSS

function StudyRoom({ setCurrentPage, setCurrentRoom }) {
  const courses = [
    "Data Structures",
    "Operating Systems",
    "Database Management",
    "Computer Networks",
    "Machine Learning",
    "Artificial Intelligence",
    "Software Engineering",
    "Web Development",
    "Cyber Security",
    "Cloud Computing",
  ];

  const [joinedCourse, setJoinedCourse] = useState("");

  const joinRoom = (course) => {
    setJoinedCourse(course);
    setCurrentRoom(course); // pass room to App
    setCurrentPage("roomchat"); // navigate to chat
  };

  return (
    <div className="rooms">
      <h2>📚 Study Rooms</h2>

      <div className="room-container">
        {courses.map((course, idx) => (
          <div className="room-card" key={idx}>
            <h3>{course}</h3>
            <button onClick={() => joinRoom(course)}>Join Group</button>

            {joinedCourse === course && (
              <p className="join-message">✅ You successfully joined this course</p>
            )}
          </div>
        ))}
      </div>

      <button
        className="back-home-btn"
        onClick={() => setCurrentPage("home")}
      >
        ← Back to Home
      </button>
    </div>
  );
}

export default StudyRoom;