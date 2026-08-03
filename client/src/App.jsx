
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

import Profile from "./pages/Profile";
import Aptitude from "./pages/Aptitude";
import Coding from "./pages/Coding";
import CompanyQuestions from "./pages/CompanyQuestions";
import MockInterview from "./pages/MockInterview";
import ResumeBuilder from "./pages/ResumeBuilder";
import Results from "./pages/Results";
import Analytics from "./pages/Analytics";


// New Pages
import Leaderboard from "./pages/Leaderboard";
import DailyChallenge from "./pages/DailyChallenge";



import InterviewExperience from "./pages/InterviewExperience";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Authentication */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Profile */}
        <Route path="/profile" element={<Profile />} />

       

        {/* Aptitude */}
        <Route path="/aptitude" element={<Aptitude />} />

        {/* Coding */}
        <Route path="/coding" element={<Coding />} />

        {/* Company Preparation */}
        <Route
          path="/companyquestions"
          element={<CompanyQuestions />}
        />

        {/* Mock Interview */}
        <Route
          path="/mockinterview"
          element={<MockInterview />}
        />

        {/* Resume Builder */}
        <Route
          path="/resumebuilder"
          element={<ResumeBuilder />}
        />

        {/* Results */}
        <Route path="/results" element={<Results />} />

        {/* Analytics */}
        <Route
          path="/analytics"
          element={<Analytics />}
        />

        {/* Leaderboard */}
        <Route
          path="/leaderboard"
          element={<Leaderboard />}
        />

        {/* Daily Challenge */}
        <Route
          path="/dailychallenge"
          element={<DailyChallenge />}
        />

        {/* Admin Panel */}
    
        
       
        
        <Route
         path="/interviewexperience"
        element={<InterviewExperience />}
        />
       
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
