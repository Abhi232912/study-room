import { useState, useRef } from "react";
import students from "../data/Students";
import "../style/livechat.css";

function LiveChat({ setCurrentPage, setAcceptedUser }) {

  const [connectionStatus, setConnectionStatus] = useState({});
  const [query, setQuery] = useState("");
  const [expand, setExpand] = useState(false);

  const searchRef = useRef(null);

  /* CONNECT REQUEST */

  const handleConnect = (student) => {

    setConnectionStatus(prev => ({
      ...prev,
      [student.id]: "loading"
    }));

    setTimeout(() => {

      setConnectionStatus(prev => ({
        ...prev,
        [student.id]: "requested"
      }));

      const audio = new Audio(
        "https://cdn.pixabay.com/download/audio/2022/03/15/audio_115b9b4b9b.mp3"
      );

      audio.play().catch(() => {});

      setTimeout(() => {

        setAcceptedUser(student);
        setCurrentPage("conversation");

      }, 3000);

    }, 1000);
  };


  /* SEARCH FILTER */

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(query.toLowerCase()) ||
    student.course.toLowerCase().includes(query.toLowerCase())
  );


  return (

    <div className="livechat-page">

      {/* ================= NAVBAR ================= */}

      <div className="chat-navbar">

        {/* BACK BUTTON */}

        <button
          className="back-home-btn"
          onClick={() => setCurrentPage("home")}
        >
          ← Back
        </button>


        {/* SEARCH BAR */}

        <div className="nav-center" ref={searchRef}>

          <div className={`search-container ${expand ? "active" : ""}`}>

            <input
              type="text"
              className="search-input"
              placeholder="Search students or courses..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />

            <button
              className="search-icon"
              onClick={() => setExpand(!expand)}
            >
              🔍
            </button>

          </div>

        </div>


        {/* EMPTY RIGHT SIDE (for alignment) */}

        <div style={{ width: "80px" }}></div>

      </div>


      {/* ================= HEADER ================= */}

      <h1>Connect With Study Partners</h1>
      <p>Find students studying similar subjects.</p>


      {/* ================= STUDENT GRID ================= */}

      <div className="students-grid">

        {filteredStudents.length === 0 && (
          <p>No students found.</p>
        )}

        {filteredStudents.map((student) => {

          const status = connectionStatus[student.id];

          return (

            <div key={student.id} className="student-card">

              {student.image && (
                <img src={student.image} alt={student.name} />
              )}

              <h3>{student.name}</h3>
              <p>{student.course}</p>

              <button
                className={`connect-btn ${status === "requested" ? "requested" : ""}`}
                onClick={() => handleConnect(student)}
                disabled={status === "loading" || status === "requested"}
              >

                {status === "loading"
                  ? "Sending..."
                  : status === "requested"
                  ? "Requested ✓"
                  : "Connect"}

              </button>

            </div>

          );

        })}

      </div>

    </div>

  );
}

export default LiveChat;