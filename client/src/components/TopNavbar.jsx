import "./TopNavbar.css";

function TopNavbar() {
  return (
    <div className="top-navbar">

        <div className="nav-left">

            <h2 className="nav-title">
                🚀 AI Placement Portal
            </h2>

        </div>

        <div className="nav-right">

            <input
                className="search-box"
                placeholder="Search..."
            />

            <div className="notification">
                🔔
            </div>

            <div className="profile">
                👤
                <span>Dilip Kumar</span>
            </div>

        </div>

    </div>
);
}

export default TopNavbar;