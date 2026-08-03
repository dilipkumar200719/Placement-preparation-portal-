import { useState } from "react";
import API from "../api/api";

function AddCodingQuestion() {
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    difficulty: "",
    problem: "",
    input: "",
    output: "",
    solution: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/coding", formData);

      alert("Coding Question Added");

      setFormData({
        title: "",
        company: "",
        difficulty: "",
        problem: "",
        input: "",
        output: "",
        solution: "",
      });
    } catch (error) {
      console.log(error);
      alert("Failed to Add Question");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>💻 Add Coding Question</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Question Title"
          value={formData.title}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="text"
          name="company"
          placeholder="Company"
          value={formData.company}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="text"
          name="difficulty"
          placeholder="Difficulty"
          value={formData.difficulty}
          onChange={handleChange}
        />
        <br /><br />

        <textarea
          name="problem"
          placeholder="Problem Statement"
          value={formData.problem}
          onChange={handleChange}
          rows="5"
          cols="60"
        />
        <br /><br />

        <textarea
          name="input"
          placeholder="Input Format"
          value={formData.input}
          onChange={handleChange}
          rows="3"
          cols="60"
        />
        <br /><br />

        <textarea
          name="output"
          placeholder="Output Format"
          value={formData.output}
          onChange={handleChange}
          rows="3"
          cols="60"
        />
        <br /><br />

        <textarea
          name="solution"
          placeholder="Solution"
          value={formData.solution}
          onChange={handleChange}
          rows="5"
          cols="60"
        />
        <br /><br />

        <button type="submit">
          Add Coding Question
        </button>
      </form>
    </div>
  );
}

export default AddCodingQuestion;