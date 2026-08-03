
import { useState } from "react";

function InterviewExperience() {
  const [experiences, setExperiences] = useState([
    {
      company: "TCS",
      role: "NQT",
      experience:
        "Aptitude round had 20 questions. Technical interview focused on projects.",
    },
  ]);

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [experience, setExperience] = useState("");

  const handleSubmit = () => {
    if (!company || !role || !experience) {
      alert("Please fill all fields");
      return;
    }

    const newExperience = {
      company,
      role,
      experience,
    };

    setExperiences([
      newExperience,
      ...experiences,
    ]);

    setCompany("");
    setRole("");
    setExperience("");
  };

  return (
    <div
      style={{
        maxWidth: "1000px",
        margin: "auto",
        padding: "20px",
      }}
    >
      <h1>🎤 Interview Experience Portal</h1>

      <input
        type="text"
        placeholder="Company Name"
        value={company}
        onChange={(e) =>
          setCompany(e.target.value)
        }
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "10px",
        }}
      />

      <input
        type="text"
        placeholder="Role"
        value={role}
        onChange={(e) =>
          setRole(e.target.value)
        }
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "10px",
        }}
      />

      <textarea
        rows="5"
        placeholder="Share Interview Experience"
        value={experience}
        onChange={(e) =>
          setExperience(e.target.value)
        }
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "10px",
        }}
      />

      <button
        onClick={handleSubmit}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        Submit Experience
      </button>

      <hr />

      <h2>Previous Experiences</h2>

      {experiences.map((exp, index) => (
        <div
          key={index}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "10px",
          }}
        >
          <h3>{exp.company}</h3>

          <p>
            <strong>Role:</strong> {exp.role}
          </p>

          <p>{exp.experience}</p>
        </div>
      ))}
    </div>
  );
}

export default InterviewExperience;
