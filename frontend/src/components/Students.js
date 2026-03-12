import React, { useEffect, useState } from "react";
import "../style/students.css";

function Students({ setCurrentPage }) {

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    fetch("http://localhost:5000/students")
      .then((res) => res.json())
      .then((data) => {
        setStudents(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log("Error fetching students:", err);
        setLoading(false);
      });

  }, []);
const handleConnect = (receiverId) => {

  const senderId = 1;

  fetch("http://localhost:5000/api/connect", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      sender_id: senderId,
      receiver_id: receiverId
    })
  })
    .then(res => res.json())
    .then(data => {

      if (data.success) {
        alert("Connection request sent ✅");
      } else {
        alert("Request failed");
      }

    })
    .catch(err => {
      console.log(err);
    });

};
  return (

    <div className="students-page">

      <h2 className="students-title">👨‍🎓 Students Community</h2>

      <button
        className="back-btn"
        onClick={() => setCurrentPage("home")}
      >
        ← Back
      </button>

      <div className="students-container">

        {loading ? (
          <p>Loading students...</p>
        ) : students.length === 0 ? (
          <p>No students found</p>
        ) : (
          students.map((student) => (
  <div className="student-card" key={student.id}>

              <img
                src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                alt="profile"
                className="student-img"
              />

              <h3>{student.name}</h3>

              <span className="skill-badge">
                {student.skill}
              </span>

              <button
                className="connect-btn"
                onClick={() => handleConnect(student.id)}
              >
                Connect
              </button>

            </div>

          ))
        )}

      </div>

    </div>

  );
}

export default Students;