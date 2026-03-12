import { useEffect, useState, useRef } from "react";
import "../style/home.css";
import "../style/theme.css";
// import Students from "./Students";
import Features from "./Features";

function Home({ setCurrentPage }) {

  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "ocean"
  );

  const searchRef = useRef(null);

  /* Apply theme */
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  /* Toggle theme */
  const toggleTheme = () => {
    if (theme === "ocean") {
      setTheme("dark");
    } else if (theme === "dark") {
      setTheme("light");
    } else {
      setTheme("ocean");
    }
  };

  const [profileImage, setProfileImage] = useState("");

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("profileData"));

    if (storedUser && storedUser.profileImage) {
      setProfileImage(storedUser.profileImage);
    }
  }, []);

  return (

    <div className="main-container">

      {/* NAVBAR */}
      <nav className="top-navbar">

        <div className="nav-left">

          <button
            className="nav-button"
            onClick={() => setCurrentPage("home")}
          >
            Home
          </button>

        </div>

        <div className="nav-right">

          {/* THEME BUTTON */}
          <button className="theme-toggle-btn" onClick={toggleTheme}>
            {theme === "ocean" && "🌊"}
            {theme === "dark" && "🌙"}
            {theme === "light" && "🌞"}
          </button>

<button onClick={() => setCurrentPage("requests")}>
Connection Requests
</button>

<button onClick={() => setCurrentPage("connections")}>
My Connections
</button>

          {/* PROFILE IMAGE */}
          <div
            className="profile-btn"
            onClick={() => setCurrentPage("profile")}
          >

            <img
              src={
                profileImage ||
                "https://cdn-icons-png.flaticon.com/512/149/149071.png"
              }
              alt="profile"
              className="nav-profile-img"
            />

          </div>

        </div>

      </nav>

      {/* HERO */}
      <div className="content">

        <h1>Welcome to StudyTogether</h1>

        <p>
          Connect • Collaborate • Achieve Your Goals
        </p>

      </div>

      {/* CHATBOT */}
      <button
        className="help-button"
        onClick={() => setCurrentPage("chatbot")}
      >
        💬
      </button>

      {/* FEATURES */}
      <Features setCurrentPage={setCurrentPage} />

      {/* FOOTER */}
      <footer className="interactive-footer">

        <div className="footer-content">

          <h3 className="footer-logo">
            StudyTogether
          </h3>

          <p className="footer-tagline">
            Learn • Connect • Grow
          </p>

          <div className="footer-hover-text">
            Building the future of student collaboration 🚀
          </div>

        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} StudyTogether
        </div>

      </footer>

    </div>

  );

}

export default Home;