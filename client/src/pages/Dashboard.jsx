import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/api";

import "./Dashboard.css";
import Sidebar from "../components/Sidebar";
import DashboardHeader from "../components/Dashboard/DashboardHeader";
import StatsCards from "../components/Dashboard/StatsCards";
import PlacementReadiness from "../components/Dashboard/PlacementReadiness";
import QuickActions from "../components/Dashboard/QuickActions";
import DailyChallenge from "../components/Dashboard/DailyChallenge";
import RecentActivity from "../components/Dashboard/RecentActivity";
import JobsSection from "../components/Dashboard/JobsSection";
import TopNavbar from "../components/TopNavbar";
import Footer from "../components/Footer";
function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [codingScore, setCodingScore] = useState(0);
  const [aptitudeScore, setAptitudeScore] = useState(0);
  const [profileCompletion] = useState(90);

  useEffect(() => {
    const loadJobs = async () => {
      try {
        const response = await API.get("/jobs");
        setJobs(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    loadJobs();

    const coding =
      Number(localStorage.getItem("codingScore")) || 0;

    const aptitude =
      Number(localStorage.getItem("aptitudeScore")) || 0;

    setCodingScore(coding);
    setAptitudeScore(aptitude);
  }, []);

  const placementReadiness = Math.round(
    (codingScore + aptitudeScore + profileCompletion) / 3
  );

  const handleApply = async (job) => {
    try {
      await API.post("/apply", {
        company: job.company,
        role: job.role,
        studentEmail: "dilip@gmail.com",
      });

      alert("Application Submitted Successfully");
    } catch (error) {
      console.log(error);
      alert("Application Failed");
    }
  };

  return (
    <>
      <Sidebar />
      <TopNavbar />

        <div className="dashboard-container">
        <DashboardHeader />

        {/* Feature Cards */}
        <div className="feature-grid">
          {[
            {
              path: "/profile",
              title: "👤 My Profile",
              desc: "Manage Profile",
            },
            {
              path: "/aptitude",
              title: "🧠 Aptitude Test",
              desc: "Quant & Reasoning",
            },
            {
              path: "/coding",
              title: "💻 Coding Practice",
              desc: "DSA Questions",
            },
            {
              path: "/companyquestions",
              title: "🏢 Company Prep",
              desc: "Company Wise Questions",
            },
            {
              path: "/mockinterview",
              title: "🎤 Mock Interview",
              desc: "Interview Simulator",
            },
            {
              path: "/resumebuilder",
              title: "📄 Resume Builder",
              desc: "Create ATS Resume",
            },
            {
              path: "/analytics",
              title: "📊 Analytics",
              desc: "Performance Dashboard",
            },
            {
              path: "/leaderboard",
              title: "🏆 Leaderboard",
              desc: "Top Students",
            },
            {
              path: "/dailychallenge",
              title: "🔥 Daily Challenge",
              desc: "Practice Daily",
            },
            
          ].map((item, index) => (
            <Link
              key={index}
              to={item.path}
              style={{
                textDecoration: "none",
                color: "white",
              }}
            >
             <div className="feature-card">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>

        <StatsCards
  codingScore={codingScore}
  aptitudeScore={aptitudeScore}
  placementReadiness={placementReadiness}
/>

        <hr />

       <PlacementReadiness
    codingScore={codingScore}
    aptitudeScore={aptitudeScore}
    profileCompletion={profileCompletion}
    placementReadiness={placementReadiness}
/>

<hr />
<QuickActions />

<hr />
<DailyChallenge />

<hr />
<RecentActivity />

<hr />

        <hr />
<JobsSection
  jobs={jobs}
  handleApply={handleApply}
/>
 <Footer />
       
      </div>
    </>
  );
}

export default Dashboard;


