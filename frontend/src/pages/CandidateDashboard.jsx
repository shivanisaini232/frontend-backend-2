
import { Link } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";
import jobs from "../data/Jobs";
import "./CandidateDashboard.css";

function CandidateDashboard() {

  // Get user safely from AuthContext
  const auth = useAuth();
  const user = auth?.user;

  const candidateName =
    user?.name || user?.fullName || "Candidate";

  // Show only first 3 jobs
  const recentJobs = Array.isArray(jobs)
    ? jobs.slice(0, 3)
    : [];

  return (
    <div className="candidate-dashboard">

      {/* Dashboard Header */}
      <div className="candidate-dashboard-header">
        <div>
          <p className="candidate-dashboard-subtitle">
            Candidate Panel
          </p>

          <h1>Welcome, {candidateName}!</h1>

          <p>
            Find opportunities and manage your job applications.
          </p>
        </div>

        <Link
          to="/jobs"
          className="candidate-browse-jobs-btn"
        >
          Browse Jobs
        </Link>
      </div>

      {/* Dashboard Statistics */}
      <div className="candidate-dashboard-stats">

        <div className="candidate-stat-card">
          <h3>Applications</h3>
          <strong>0</strong>
          <p>Jobs you have applied for</p>
        </div>

        <div className="candidate-stat-card">
          <h3>Shortlisted</h3>
          <strong>0</strong>
          <p>Applications shortlisted</p>
        </div>

        <div className="candidate-stat-card">
          <h3>Interviews</h3>
          <strong>0</strong>
          <p>Upcoming interviews</p>
        </div>

        <div className="candidate-stat-card">
          <h3>Saved Jobs</h3>
          <strong>0</strong>
          <p>Jobs saved for later</p>
        </div>

      </div>

      {/* Dashboard Sections */}
      <div className="candidate-dashboard-sections">

        {/* Quick Actions */}
        <section className="candidate-dashboard-section">

          <div className="candidate-section-heading">
            <h2>Quick Actions</h2>
          </div>

          <div className="candidate-quick-actions">

            <Link
              to="/jobs"
              className="candidate-action-card"
            >
              <span className="candidate-action-icon">
                ⌕
              </span>

              <div>
                <h3>Explore Jobs</h3>
                <p>Find jobs matching your skills</p>
              </div>
            </Link>

            <Link
              to="/my-applications"
              className="candidate-action-card"
            >
              <span className="candidate-action-icon">
                ▤
              </span>

              <div>
                <h3>My Applications</h3>
                <p>Track your application status</p>
              </div>
            </Link>

            <Link
              to="/profile"
              className="candidate-action-card"
            >
              <span className="candidate-action-icon">
                ♙
              </span>

              <div>
                <h3>My Profile</h3>
                <p>Update your profile details</p>
              </div>
            </Link>

          </div>
        </section>

        {/* Recommended Jobs */}
        <section className="candidate-dashboard-section">

          <div className="candidate-section-heading">
            <h2>Recommended Jobs</h2>

            <Link to="/jobs">
              View All Jobs
            </Link>
          </div>

          {recentJobs.length === 0 ? (

            <div className="candidate-empty-state">
              <h3>No jobs available</h3>
              <p>
                New job opportunities will appear here.
              </p>
            </div>

          ) : (

            <div className="candidate-recommended-jobs">

              {recentJobs.map((job) => {

                const jobId = job._id || job.id;

                const companyName =
                  typeof job.company === "string"
                    ? job.company
                    : job.company?.name || "Company";

                return (
                  <div
                    className="candidate-recommended-job"
                    key={jobId}
                  >

                    <div>
                      <h3>{job.title}</h3>

                      <p>{companyName}</p>

                      <span>
                        {job.location || "Location not specified"}
                      </span>
                    </div>

                    <Link to={`/jobs/${jobId}`}>
                      View Job
                    </Link>

                  </div>
                );
              })}

            </div>

          )}

        </section>

      </div>
    </div>
  );
}

export default CandidateDashboard;
