import { useState } from "react";
import "./ResumeBuilder.css";

function ResumeBuilder() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    skills: "",
    education: "",
    projects: "",
    certifications: "",
    experience: "",
  });

  const [generated, setGenerated] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const generateResume = () => {
    setGenerated(true);
  };

  return (
   <div className="page-container">
      <h1>📄 Resume Builder</h1>

      {!generated ? (
        <>
          <input
            className="resume-input"
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            style={{ width: "100%", marginBottom: "10px" }}
          />

          <input
            className="resume-input"
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            style={{ width: "100%", marginBottom: "10px" }}
          />

          <input
            className="resume-input"
            type="text"
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
            style={{ width: "100%", marginBottom: "10px" }}
          />

          <textarea
            className="resume-textarea"
            name="skills"
            placeholder="Skills"
            rows="3"
            onChange={handleChange}
            style={{ width: "100%", marginBottom: "10px" }}
          />

          <textarea
            className="resume-textarea"
            name="education"
            placeholder="Education"
            rows="3"
            onChange={handleChange}
            style={{ width: "100%", marginBottom: "10px" }}
          />

          <textarea
            className="resume-textarea"
            name="projects"
            placeholder="Projects"
            rows="4"
            onChange={handleChange}
            style={{ width: "100%", marginBottom: "10px" }}
          />

          <textarea
            className="resume-textarea"
            name="certifications"
            placeholder="Certifications"
            rows="3"
            onChange={handleChange}
            style={{ width: "100%", marginBottom: "10px" }}
          />

          <textarea
            className="resume-textarea"
            name="experience"
            placeholder="Experience"
            rows="3"
            onChange={handleChange}
            style={{ width: "100%", marginBottom: "10px" }}
          />

          <button
            className="resume-btn"
            onClick={generateResume}
            style={{
              padding: "10px 20px",
            }}
          >
            Generate Resume
          </button>
        </>
      ) : (
       <div className="resume-preview">
          <h1>{formData.name}</h1>

          <p>{formData.email}</p>
          <p>{formData.phone}</p>

          <hr />

          <h2>Skills</h2>
          <p>{formData.skills}</p>

          <h2>Education</h2>
          <p>{formData.education}</p>

          <h2>Projects</h2>
          <p>{formData.projects}</p>

          <h2>Certifications</h2>
          <p>{formData.certifications}</p>

          <h2>Experience</h2>
          <p>{formData.experience}</p>

          <button
            className="resume-btn"
            onClick={() => window.print()}
            style={{
              marginTop: "20px",
              padding: "10px 20px",
            }}
          >
            🖨 Print Resume
          </button>
        </div>
      )}
    </div>
  );
}

export default ResumeBuilder;