import { useState } from "react";
import API from "../api/api";


function AddJob() {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [packageValue, setPackageValue] = useState("");
  const [location, setLocation] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/jobs", {
        company,
        role,
        package: packageValue,
        location,
      });

      alert("Job Added Successfully");

      setCompany("");
      setRole("");
      setPackageValue("");
      setLocation("");
    } catch (error) {
      console.log(error);
      alert("Failed to Add Job");
    }
  };

  return (
    <>
      

      <div style={{ padding: "20px" }}>
        <h1>Add Job</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Company Name"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />

          <br />
          <br />

          <input
            type="text"
            placeholder="Role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />

          <br />
          <br />

          <input
            type="text"
            placeholder="Package"
            value={packageValue}
            onChange={(e) => setPackageValue(e.target.value)}
          />

          <br />
          <br />

          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <br />
          <br />

          <button type="submit">
            Add Job
          </button>
        </form>
      </div>
    </>
  );
}

export default AddJob;