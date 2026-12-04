
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Briefcase,
  IndianRupee,
  Clock,
  Building2,
} from "lucide-react";

import { jobs } from "../data/Jobs";
import "./JobDetail.css";

export default function JobDetails() {
  const { id } = useParams();

  const job = jobs.find(
    (item) => String(item._id || item.id) === String(id)
  );

  if (!job) {
    return (
      <div className="job-not-found">
        <h2>Job Not Found</h2>
        <p>This job may have been removed.</p>
        <Link to="/jobs">Browse Jobs</Link>
      </div>
    );
  }

  const requirements = job.requirements || [];
  const responsibilities = job.responsibilities || [];

  return (
    <div className="job-details-page">
      <div className="job-details-container">

        <Link to="/jobs" className="back-to-jobs">
          <ArrowLeft size={18} />
          Back to Jobs
        </Link>

        <div className="job-details-layout">

          {/* Main Job Details */}
          <div className="job-details-card">

            <div className="job-details-header">

              <div className="job-company-icon">
                <Building2 size={28} />
              </div>

              <div>
                <h1>{job.title}</h1>
                <p>{job.company}</p>
              </div>

              <span className="job-type-badge">
                {job.jobType || job.type || "Full-time"}
              </span>

            </div>

            <div className="job-meta">

              <span>
                <MapPin size={17} />
                {job.location || "India"}
              </span>

              <span>
                <Briefcase size={17} />
                {job.jobType || job.type || "Full-time"}
              </span>

              <span>
                <IndianRupee size={17} />
                {job.salary || "Not specified"}
              </span>

              <span>
                <Clock size={17} />
                {job.experience || "Not specified"}
              </span>

            </div>

            <div className="job-section">
              <h2>Job Description</h2>
              <p>
                {job.description || "No description available."}
              </p>
            </div>

            <div className="job-section">
              <h2>Requirements</h2>

              {requirements.length > 0 ? (
                <ul>
                  {requirements.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p>Requirements not specified.</p>
              )}
            </div>

            <div className="job-section">
              <h2>Responsibilities</h2>

              {responsibilities.length > 0 ? (
                <ul>
                  {responsibilities.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p>Responsibilities not specified.</p>
              )}
            </div>

          </div>

          {/* Apply Sidebar */}
          <aside className="apply-sidebar">

            <h2>Ready to apply?</h2>

            <p>
              Submit your application and take the next
              step in your career.
            </p>

            <Link
              to={`/jobs/${job._id || job.id}/apply`}
              className="apply-now-btn"
            >
              Apply for this Job
            </Link>

            <div className="sidebar-info">
              <span>Company</span>
              <strong>{job.company}</strong>
            </div>

            <div className="sidebar-info">
              <span>Job Type</span>
              <strong>
                {job.jobType || job.type || "Full-time"}
              </strong>
            </div>

            <div className="sidebar-info">
              <span>Location</span>
              <strong>{job.location || "India"}</strong>
            </div>

          </aside>

        </div>
      </div>
    </div>
  );
}
