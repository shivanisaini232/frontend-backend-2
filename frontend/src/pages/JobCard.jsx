
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  MapPin,
  Clock,
  DollarSign,
  ArrowUpRight,
} from "lucide-react";
import "./JobCard.css";

export default function JobCard({ job }) {
  if (!job) return null;

  const jobId = job._id || job.id;

  const companyName =
    typeof job.company === "object"
      ? job.company?.name
      : job.company;

  return (
    <article className="job-card">
      <div className="job-card-top">
        <div className="job-card-company-icon">
          <BriefcaseBusiness size={24} />
        </div>

        <span className="job-card-type">
          {job.jobType || "Full-time"}
        </span>
      </div>

      <h3 className="job-card-title">
        {job.title || "Job Title"}
      </h3>

      <p className="job-card-company">
        {companyName || "Company Name"}
      </p>

      <div className="job-card-details">
        <span>
          <MapPin size={16} />
          {job.location || "Location not specified"}
        </span>

        {job.salary && (
          <span>
            <DollarSign size={16} />
            {job.salary}
          </span>
        )}

        {job.experience && (
          <span>
            <Clock size={16} />
            {job.experience}
          </span>
        )}
      </div>

      <div className="job-card-footer">
        <Link
          to={jobId ? `/jobs/${jobId}` : "/jobs"}
          className="job-card-link"
        >
          View Details
          <ArrowUpRight size={18} />
        </Link>
      </div>
    </article>
  );
}
