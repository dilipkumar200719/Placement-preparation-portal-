
import "./Profile.css";
import Sidebar from "../components/Sidebar";
import TopNavbar from "../components/TopNavbar";

function Profile() {
  return (
    <>
        <Sidebar />
    <TopNavbar />

      <div className="page-container">

        <div className="profile-card">

          <div className="profile-image">
            👤
          </div>

          <h1>Dilip Kumar</h1>

          <p className="branch">
            Computer Science & Engineering (AI & ML)
          </p>

          <div className="profile-info">

            <p>
              <strong>Email:</strong>
              dilip@gmail.com
            </p>

            <p>
              <strong>College:</strong>
              NRI Institute of Technology
            </p>

            <p>
              <strong>CGPA:</strong>
              8.5
            </p>

            <p>
              <strong>Skills:</strong>
              Python, React, Node.js, MongoDB
            </p>

            <p>
              <strong>GitHub:</strong>
              github.com/dilip
            </p>

            <p>
              <strong>LinkedIn:</strong>
              linkedin.com/in/dilip
            </p>

            <p>
              <strong>Placement Readiness:</strong>
              88%
            </p>

          </div>

          <button className="edit-btn">
            ✏ Edit Profile
          </button>

        </div>

      </div>
    </>
  );
}

export default Profile;