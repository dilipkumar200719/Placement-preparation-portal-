import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        background: "#2563eb",
        padding: "15px",
        display: "flex",
        gap: "20px",
      }}
    >
      <Link to="/dashboard" style={{ color: "white" }}>
        Dashboard
      </Link>

      <Link to="/add-job" style={{ color: "white" }}>
        Add Job
      </Link>

      <Link to="/profile" style={{ color: "white" }}>
        Profile
      </Link>
    </nav>
  );
}

export default Navbar;