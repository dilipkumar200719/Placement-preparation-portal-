import "./DashboardComponents.css";

function JobsSection({ jobs, handleApply }) {
  return (
    <div className="jobs-section">
      <h2>💼 Available Jobs</h2>

      {jobs.length === 0 ? (
        <div className="no-jobs">
          <p>No jobs available at the moment.</p>
        </div>
      ) : (
        <div className="jobs-grid">
          {jobs.map((job) => (
            <div className="job-card-new" key={job._id}>
              <h3>{job.company}</h3>

              <p>
                <strong>Role:</strong> {job.role}
              </p>

              <p>
                <strong>Package:</strong> {job.package}
              </p>

              <p>
                <strong>Location:</strong> {job.location}
              </p>

              <button
                className="apply-btn-new"
                onClick={() => handleApply(job)}
              >
                Apply Now
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default JobsSection;