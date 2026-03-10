import { useRef, useState } from "react";
import "../style/profile.css";

function Profile({ setCurrentPage }) {

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("profileData")) || {
      name: "",
      email: "",
      course: "",
      bio: "",
      profileImage: "",
      skills: []   // ⭐ NEW FIELD
    }
  );

  const [saved, setSaved] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [newSkill, setNewSkill] = useState("");  // ⭐ NEW STATE

  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  const handleImageClick = () => {
    setShowMenu(!showMenu);
  };

  const handleImageUploadClick = () => {
    fileInputRef.current.click();
    setShowMenu(false);
  };

  const handleImageChange = (e) => {

    const file = e.target.files[0];

    if(file){

      const reader = new FileReader();

      reader.onloadend = () => {
        setUser({
          ...user,
          profileImage: reader.result
        });
      };

      reader.readAsDataURL(file);
    }

  };

  /* ⭐ ADD SKILL FUNCTION */

  const handleAddSkill = () => {

    if(newSkill.trim()==="") return;

    setUser({
      ...user,
      skills:[...(user.skills || []), newSkill]
    });

    setNewSkill("");

  };

  const handleSave = () => {

    localStorage.setItem("profileData", JSON.stringify(user));

    setSaved(true);

    setTimeout(() => setSaved(false), 2000);

  };

  const handleLogout = () => {

    localStorage.removeItem("user");

    setCurrentPage("login");

  };


  return (

    <div className="profile-page">

      {/* BACK BUTTON */}
      <button
        className="back-home-btn"
        onClick={() => setCurrentPage("home")}
      >
        ← Back to Home
      </button>

      <div className="profile-card">

        <h2>User Profile</h2>

        <div className="profile-pic">

          <img
            src={
              user.profileImage ||
              "https://cdn-icons-png.flaticon.com/512/149/149071.png"
            }
            alt="Profile"
            className="profile-img"
            onClick={handleImageClick}
          />

          <p className="change-text">Click image</p>

          {showMenu && (

            <div className="profile-menu">

              <button onClick={handleImageUploadClick}>
                Change Photo
              </button>

            </div>
          )}

        </div>


        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          style={{ display: "none" }}
          onChange={handleImageChange}
        />


        <div className="form-group">
          <label>User Name</label>
          <input
            type="text"
            name="name"
            placeholder="your name"
            value={user.name}
            onChange={handleChange}
          />
        </div>


        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="email"
            name="email"
            value={user.email}
            onChange={handleChange}
          />
        </div>


        <div className="form-group">
          <label>Interested Course</label>
          <input
            type="text"
            name="course"
            placeholder="interested course"
            value={user.course}
            onChange={handleChange}
          />
        </div>


        <div className="form-group">
          <label>About You</label>
          <textarea
            name="bio"
            placeholder="what u looking for?"
            value={user.bio}
            onChange={handleChange}
          />
        </div>


        {/* ⭐ NEW SKILL SECTION */}

        <div className="form-group">
          <label>Add New Skill</label>

          <div style={{display:"flex",gap:"10px"}}>

            <input
              type="text"
              placeholder="Enter skill"
              value={newSkill}
              onChange={(e)=>setNewSkill(e.target.value)}
            />

            <button onClick={handleAddSkill}>
              Add
            </button>

          </div>

        </div>


        {/* SHOW SKILLS */}

        <div style={{marginBottom:"10px"}}>

          {user.skills && user.skills.map((skill,index)=>(

            <span
            key={index}
            style={{
              background:"#22c55e",
              color:"white",
              padding:"5px 10px",
              borderRadius:"10px",
              marginRight:"5px",
              fontSize:"12px"
            }}
            >
            {skill}
            </span>

          ))}

        </div>


        <button className="save-btn" onClick={handleSave}>
          Save Changes
        </button>


        {/* ⭐ LOGOUT BUTTON MOVED HERE */}

        <button
        className="logout-btn"
        onClick={handleLogout}
        style={{
          marginTop:"10px",
          background:"#ef4444",
          color:"white",
          padding:"10px",
          border:"none",
          borderRadius:"20px",
          cursor:"pointer"
        }}
        >
        Logout
        </button>


        {saved && (
          <p className="success-msg">
            Profile saved successfully ✅
          </p>
        )}

      </div>

    </div>

  );

}

export default Profile;