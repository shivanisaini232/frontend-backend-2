
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, SlidersHorizontal } from "lucide-react";
import JobCard from "./JobCard";
import "./Jobs.css";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [jobType, setJobType] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/jobs");

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch jobs");
        }

        setJobs(data.jobs || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const filteredJobs = jobs.filter((job) => {
    const searchText = search.toLowerCase();

    const companyName =
      typeof job.company === "object"
        ? job.company?.name
        : job.company;

    const matchesSearch =
      job.title?.toLowerCase().includes(searchText) ||
      companyName?.toLowerCase().includes(searchText) ||
      job.location?.toLowerCase().includes(searchText);

    const matchesType =
      jobType === "All" || job.jobType === jobType;

    return matchesSearch && matchesType;
  });

  return (
    <div className="jobs-page">
      <section className="jobs-hero">
        <h1>Find your next opportunity</h1>
        <p>
          Explore jobs from companies that are looking for talented people
          like you.
        </p>

        <div className="jobs-search">
          <Search size={20} />

          <input
            type="text"
            placeholder="Search job title, company, or location"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button
            type="button"
            onClick={() => setSearch(search.trim())}
          >
            Search
          </button>
        </div>
      </section>

      <section className="jobs-content">
        <div className="jobs-toolbar">
          <div>
            <h2>Available Jobs</h2>
            <p>{filteredJobs.length} jobs found</p>
          </div>

          <div className="jobs-filter">
            <SlidersHorizontal size={18} />

            <select
              value={jobType}
              onChange={(e) => setJobType(e.target.value)}
            >
              <option value="All">All Job Types</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Internship">Internship</option>
              <option value="Contract">Contract</option>
            </select>
          </div>
        </div>

        {loading ? (
          <p>Loading jobs...</p>
        ) : error ? (
          <p>{error}</p>
        ) : filteredJobs.length > 0 ? (
          <div className="jobs-list">
            {filteredJobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>
        ) : (
          <div className="jobs-empty">
            <h3>No jobs found</h3>
            <p>Try changing your search or job type.</p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setJobType("All");
              }}
            >
              Clear Filters
            </button>
          </div>
        )}

        <div className="jobs-bottom-link">
          <Link to="/">Back to Home</Link>
        </div>
      </section>
    </div>
  );
}
