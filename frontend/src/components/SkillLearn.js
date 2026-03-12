import React from "react";
import { useState, useEffect } from "react";
import "../style/skilllearn.css";

function Skills({ setCurrentPage }) {

  const domains = [
    {
      name: "React",
      description: "Learn modern frontend development using React.",
      link: "https://react.dev/learn",
      icon: "⚛️"
    },
    {
      name: "Python",
      description: "Python is great for beginners and AI development.",
      link: "https://www.w3schools.com/python/",
      icon: "🐍"
    },
    {
      name: "Machine Learning",
      description: "Learn how computers learn from data.",
      link: "https://www.coursera.org/learn/machine-learning",
      icon: "🤖"
    },
    {
      name: "Cyber Security",
      description: "Protect systems and networks from attacks.",
      link: "https://www.cybrary.it/",
      icon: "🔐"
    },
    {
      name: "Web Development",
      description: "Build websites using HTML, CSS, and JavaScript.",
      link: "https://developer.mozilla.org/en-US/docs/Learn",
      icon: "🌐"
    },
    {
      name: "Data Structures",
      description: "Master algorithms and problem solving.",
      link: "https://www.geeksforgeeks.org/data-structures/",
      icon: "📊"
    },
    {
      name: "Cloud Computing",
      description: "Learn AWS, Azure, and cloud architecture.",
      link: "https://aws.amazon.com/training/",
      icon: "☁️"
    },
    {
      name: "System Design",
      description: "Learn how to design scalable applications.",
      link: "https://github.com/donnemartin/system-design-primer",
      icon: "🏗️"
    }
  ];

  return (
    <div className="skills">

      <h2>🚀 Learn New Skills</h2>

      <button
        className="back-home-btn"
        onClick={() => setCurrentPage("home")}
      >
        ← Back to Home
      </button>

      <div className="skills-container">

        {domains.map((domain, index) => (
          <div className="skill-card" key={index}>

            <h3>{domain.icon} {domain.name}</h3>

            <p>{domain.description}</p>

            <a
              href={domain.link}
              target="_blank"
              rel="noreferrer"
            >
              <button className="learn-btn">
                Start Learning
              </button>
            </a>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Skills;