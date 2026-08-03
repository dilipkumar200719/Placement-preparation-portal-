import { useState } from "react";
import "./CompanyQuestions.css";
import Sidebar from "../components/Sidebar";
import TopNavbar from "../components/TopNavbar";

function CompanyQuestions() {
  const companies = [
    {
      name: "TCS",
      package: "3.5 - 9 LPA",
      difficulty: "Easy",
      eligibility: "60% throughout academics",
      process: [
        "Aptitude Test",
        "Coding Round",
        "Technical Interview",
        "HR Interview",
      ],
      aptitude: [
        "Percentages",
        "Time & Work",
        "Profit & Loss",
        "Number Series",
        "Logical Reasoning",
      ],
      coding: [
        "Palindrome",
        "Reverse String",
        "Arrays",
        "Linked List",
      ],
      interview: [
        "Tell me about yourself",
        "Why TCS?",
        "Explain your project",
      ],
      website: "https://www.tcs.com",
    },

    {
      name: "Infosys",
      package: "3.6 - 8 LPA",
      difficulty: "Medium",
      eligibility: "60% throughout academics",
      process: [
        "Online Test",
        "Technical Interview",
        "HR Interview",
      ],
      aptitude: [
        "Profit & Loss",
        "Ratio",
        "Probability",
        "Logical Puzzles",
      ],
      coding: [
        "Two Sum",
        "Anagram",
        "Recursion",
        "Sorting",
      ],
      interview: [
        "Strengths and Weaknesses",
        "Project Discussion",
        "Leadership Example",
      ],
      website: "https://www.infosys.com",
    },

    {
      name: "Accenture",
      package: "4.5 - 12 LPA",
      difficulty: "Medium",
      eligibility: "60% throughout academics",
      process: [
        "Cognitive Test",
        "Coding Test",
        "Technical Round",
        "HR Round",
      ],
      aptitude: [
        "Logical Reasoning",
        "Verbal Ability",
        "Data Interpretation",
      ],
      coding: [
        "Arrays",
        "Strings",
        "Hashing",
        "Trees",
      ],
      interview: [
        "Leadership Experience",
        "Conflict Resolution",
        "Project Questions",
      ],
      website: "https://www.accenture.com",
    },

    {
      name: "Wipro",
      package: "3.5 - 7 LPA",
      difficulty: "Easy",
      eligibility: "60%",
      process: [
        "Aptitude",
        "Coding",
        "Technical Interview",
      ],
      aptitude: [
        "Percentages",
        "Ratio",
        "Logical Reasoning",
      ],
      coding: [
        "Strings",
        "Arrays",
        "Sorting",
      ],
      interview: [
        "Why Wipro?",
        "Career Goals",
      ],
      website: "https://www.wipro.com",
    },
    

    {
      name: "Cognizant",
      package: "4 - 8 LPA",
      difficulty: "Easy",
      eligibility: "60%",
      process: [
        "Online Test",
        "Technical",
        "HR",
      ],
      aptitude: [
        "Quantitative",
        "Verbal",
        "Reasoning",
      ],
      coding: [
        "Arrays",
        "Strings",
      ],
      interview: [
        "Project Explanation",
        "Strengths",
      ],
      website: "https://www.cognizant.com",
    },

    {
      name: "Capgemini",
      package: "4 - 8.5 LPA",
      difficulty: "Medium",
      eligibility: "60%",
      process: [
        "Game Based Aptitude",
        "Coding",
        "Interview",
      ],
      aptitude: [
        "Logical",
        "Numerical",
        "English",
      ],
      coding: [
        "Recursion",
        "Arrays",
      ],
      interview: [
        "Capgemini Values",
        "Technical Concepts",
      ],
      website: "https://www.capgemini.com",
    },
    {
  name: "HCL",
  package: "4 - 10 LPA",
  difficulty: "Medium",
  eligibility: "60%",
  process: [
    "Aptitude Test",
    "Coding Round",
    "Technical Interview",
    "HR Interview",
  ],
  aptitude: [
    "Probability",
    "Percentages",
    "Reasoning",
  ],
  coding: [
    "Arrays",
    "Strings",
    "Trees",
  ],
  interview: [
    "Why HCL?",
    "Project Questions",
  ],
  website: "https://www.hcltech.com",
},
    
  ];

  const [selectedCompany, setSelectedCompany] = useState(null);
  const [search, setSearch] = useState("");

  return (
<>
    <Sidebar />
    <TopNavbar />

    <div className="page-container">
      <h1 className="company-title">
  🏢 Company Wise Placement Preparation
</h1>

      <p className="company-subtitle">
  Select a company to view the complete placement roadmap,
  interview process, aptitude topics, coding topics, and interview questions.
</p>
  <input
  className="search-box"
  type="text"
  placeholder="🔍 Search Company..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>

      <div className="company-grid">
        {companies
  .filter((company) =>
    company.name.toLowerCase().includes(search.toLowerCase())
  )
  .map((company) => (
          <div
  key={company.name}
  onClick={() => setSelectedCompany(company)}
  className="company-card"
>
            <h3>{company.name}</h3>
            <p>💰 {company.package}</p>
            <p>📈 {company.difficulty}</p>
          </div>
        ))}
      </div>

      {selectedCompany && (
       <div className="company-details">
        <div className="company-header-card">

  <div className="company-name">

    <h1>🏢 {selectedCompany.name}</h1>

    <span className="company-badge">
      Hiring Now
    </span>

  </div>

  <div className="company-info">

    <div className="info-card">
      <h4>💰 Package</h4>
      <p>{selectedCompany.package}</p>
    </div>

    <div className="info-card">
      <h4>📈 Difficulty</h4>
      <p>{selectedCompany.difficulty}</p>
    </div>

    <div className="info-card">
      <h4>🎓 Eligibility</h4>
      <p>{selectedCompany.eligibility}</p>
    </div>

    <div className="info-card">
      <h4>⏳ Duration</h4>
      <p>30-45 Days</p>
    </div>

    <div className="info-card">
      <h4>💻 DSA Level</h4>
      <p>Beginner → Intermediate</p>
    </div>

  </div>

</div>
      <div className="details-grid">

  <div className="detail-box">
    <h3>📋 Selection Process</h3>

    <ul>
      {selectedCompany.process.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  </div>

  <div className="detail-box">
    <h3>🧠 Aptitude Topics</h3>

    <ul>
      {selectedCompany.aptitude.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  </div>

  <div className="detail-box">
  <h3>💻 Coding Topics</h3>

  <ul>
    {selectedCompany.coding.map((item, index) => (
      <li key={index}>{item}</li>
    ))}
  </ul>
</div>

    
  <div className="detail-box">
    <h3>🎤 Interview Questions</h3>

    <ul>
      {selectedCompany.interview.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  </div>
  <div className="detail-box">
  <h3>⭐ Interview Tips</h3>

  <ul>
    <li>Be confident while answering.</li>
    <li>Explain your projects clearly.</li>
    <li>Maintain eye contact.</li>
    <li>Revise OOP, DBMS, OS and CN.</li>
    <li>Practice HR questions before the interview.</li>
  </ul>
</div>

</div>
<div className="detail-box" style={{ marginTop: "25px" }}>

  <h3>🚀 Preparation Tips</h3>

  <ul>

<li>✅ Practice 100+ Aptitude Questions</li>

<li>✅ Solve 50+ DSA Problems</li>

<li>✅ Revise DBMS, OOP, OS, CN</li>

<li>✅ Prepare HR Questions</li>

<li>✅ Take Mock Interviews</li>

<li>✅ Build 2-3 Strong Projects</li>

</ul>

</div>
  <div className="roadmap-box">

<h2>🛣 Placement Preparation Roadmap</h2>

<div className="roadmap-grid">

<div className="road-step">
<h3>Step 1</h3>
<p>Learn Aptitude Basics</p>
</div>

<div className="road-step">
<h3>Step 2</h3>
<p>Practice DSA Problems</p>
</div>

<div className="road-step">
<h3>Step 3</h3>
<p>Build 2-3 Projects</p>
</div>

<div className="road-step">
<h3>Step 4</h3>
<p>Revise DBMS, OS, CN & OOP</p>
</div>

<div className="road-step">
<h3>Step 5</h3>
<p>Take Mock Interviews</p>
</div>

<div className="road-step">
<h3>Step 6</h3>
<p>Apply for Company Placements</p>
</div>

</div>

</div>


          <a
            href={selectedCompany.website}
            target="_blank"
            rel="noreferrer"
          >
            <button className="website-btn">
              Visit Company Website
            </button>
          </a>
        </div>
      )}
    </div>
    </>
  );
}

export default CompanyQuestions;