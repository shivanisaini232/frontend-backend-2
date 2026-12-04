
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Public Pages
import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetail";
import ApplyJob from "./pages/ApplyJob";
import Login from "./pages/Login";
import Register from "./pages/Register";

// Candidate Pages
import MyApplications from "./pages/MyApplications";
import Profile from "./pages/Profile";
import CandidateDashboard from "./pages/CandidateDashboard";
import SavedJobs from "./pages/SavedJobs";

// Recruiter Pages
import PostJob from "./pages/PostJob";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import ManageJobs from "./pages/ManageJobs";
import Applicants from "./pages/Applicant";

// General Dashboard
import Dashboard from "./pages/Dashboard";

// Admin Pages
import AdminDashboard from "./pages/AdminDashboard";
import AdminUsers from "./pages/AdminUsers";
import AdminJobs from "./pages/AdminJobs";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Candidate Routes */}
        <Route
          path="/candidate/dashboard"
          element={<CandidateDashboard />}
        />
        <Route
          path="/my-applications"
          element={<MyApplications />}
        />
        <Route path="/saved-jobs" element={<SavedJobs />} />
        <Route
          path="/jobs/:id/apply"
          element={<ApplyJob />}
        />
        <Route path="/profile" element={<Profile />} />

        {/* Recruiter Routes */}
        <Route
          path="/recruiter/dashboard"
          element={<RecruiterDashboard />}
        />
        <Route
          path="/recruiter/jobs"
          element={<ManageJobs />}
        />
        <Route
          path="/recruiter/applicants"
          element={<Applicants />}
        />
        <Route path="/post-job" element={<PostJob />} />

        {/* Admin Routes */}
        <Route
          path="/admin/dashboard"
          element={<AdminDashboard />}
        />
        <Route
          path="/admin/users"
          element={<AdminUsers />}
        />
        <Route
          path="/admin/jobs"
          element={<AdminJobs />}
        />

        {/* General Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

      </Routes>

      <Footer />
    </>
  );
}

export default App;
