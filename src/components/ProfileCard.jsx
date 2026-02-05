import { useState } from "react";
import "./ProfileCard.css";

function ProfileCard() {

  const [isOnline, setIsOnline] = useState(true);


  const toggleStatus = () => {
    setIsOnline((prevStatus) => !prevStatus); 
  };

  return (
    <div className="card">
      {/* Header */}
      <div className="header">
        <img
          src="https://i.pravatar.cc/150?img=32"
          alt="profile"
          className="avatar"
        />

        <div className="info">
          <h2>Eren Yeager</h2>
          <p className="role">INTERN</p>
        </div>

        <div
          className={`status ${isOnline ? "online" : "offline"}`}
          onClick={toggleStatus} 
        >
          <span className="dot"></span>
          {isOnline ? "Online" : "Offline"}
        </div>
      </div>

      {/* Bio */}
      <p className="bio">
        Experienced with building scalable web applications in agile teams.
      </p>

      {/* Location */}
      <p className="location">📍 HYDERABAD,INDIA</p>

      {/* Skills */}
      <h4 className="section-title">Skills</h4>
      <div className="skills">
        <span className="active">React</span>
        <span>Node.js</span>
        <span>UI/UX</span>
        <span>Testing</span>
      </div>

      {/* Projects and Tasks */}
      <div className="stats">
        <div className="projects">
          <h5>Projects</h5>
          <p>24</p>
        </div>
        <div className="tasks">
          <h5>Tasks</h5>
          <p>56</p>
        </div>
      </div>

      {/* Contact */}
      <div className="contact">
        <p>
          <span role="img" aria-label="email">📧</span> erenyeager123@email.com
        </p>
        <p>
          <span role="img" aria-label="phone">📞</span> +91 1234567890
        </p>
        <p>Joined March 2025</p>
      </div>
    </div>
  );
}

export default ProfileCard;
