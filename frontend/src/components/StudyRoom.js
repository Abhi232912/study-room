import React, { useState } from "react";
import "../style/studyroom.css";

function StudyRooms({setCurrentPage}) {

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
        "Cloud Computing"
    ];

    const [joinedCourse, setJoinedCourse] = useState("");

    const joinRoom = (course) => {
        setJoinedCourse(course);
    };

   

    return (
        <div className="rooms">

            <h2>📚 Study Rooms</h2>

          
            <div className="room-container">

                {courses.map((course, index) => (
                    <div className="room-card" key={index}>

                        <h3>{course}</h3>

                        <button onClick={() => joinRoom(course)}>
                            Join Group
                        </button>

                        {joinedCourse === course && (
                            <p className="join-message">
                                ✅ You successfully joined this course
                            </p>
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

export default StudyRooms;