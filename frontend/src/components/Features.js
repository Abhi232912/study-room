import React from "react";
import { FaUsers, FaComments, FaChartLine, FaClock } from "react-icons/fa";
import "../style/features.css";

function Features({ setCurrentPage }) {

  return (

    <section className="features">

      <h2>Why Study Together?</h2>

      <div className="feature-container">

        {/* Study Rooms */}
        <div
          className="feature-card"
          onClick={() => setCurrentPage("studyroom")}
          style={{ cursor: "pointer" }}
        >
          <FaUsers className="icon" />
          <h3>Study Rooms</h3>
          <p>Create or join study rooms based on your subjects.</p>
        </div>


        {/* Live Chat */}
        <div
          className="feature-card"
          onClick={() => setCurrentPage("livechat")}
          style={{ cursor: "pointer" }}
        >
          <FaComments className="icon" />
          <h3>Live Chat</h3>
          <p>Discuss topics and share resources in real-time.</p>
        </div>

        {/* feature card */}

        <div
          className="feature-card"
          onClick={() => setCurrentPage("students")}
        >
          👨‍🎓 Students
        </div>

        {/* Track Progress */}
        <div className="feature-card"
          onClick={() => setCurrentPage("todolist")}
          style={{ cursor: "pointer" }}
        >
          <FaChartLine className="icon" />
          <h3>Track Progress</h3>
          <p>Monitor your study hours and improvement.</p>
        </div>


        {/*new skills*/}
        <div className="feature-card"
          onClick={() => setCurrentPage("skill")}
          style={{ cursor: "pointer" }}
        >
          <FaClock className="icon" />
          <h3>Learn New skill Online</h3>
          <p>Explore and Learn new domains.</p>
        </div>


        {/* Games */}
        <div className="feature-card"
          onClick={() => setCurrentPage("game")}
          style={{ cursor: "pointer" }}
        >
          <FaClock className="icon" />
          <h3>Games</h3>
          <p>Relax sometime to play refreshment games.</p>
        </div>

      </div>

    </section>

  );

}

export default Features;