import "./DashboardComponents.css";

function DashboardHeader() {
  const hour = new Date().getHours();

  const greeting =
  hour < 12
    ? "Good Morning ☀️"
    : hour < 17
    ? "Good Afternoon 🌤️"
    : "Good Evening 🌙";

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="dashboard-header">
      <div>
        <h1>{greeting}, Dilip 👋</h1>
        <p>{today}</p>
      </div>

      <div className="portal-title">
        <h2>AI Placement Preparation Portal</h2>
        <span>Prepare • Practice • Get Placed</span>
      </div>
    </div>
  );
}

export default DashboardHeader;