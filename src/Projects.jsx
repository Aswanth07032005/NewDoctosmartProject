import { Link } from "react-router-dom";
import "./Projects.css";

function Projects() {
  return (
    <div className="dashboard">

      <div className="hero-section">
        <h1>My React Projects</h1>
        <p>Portfolio Dashboard</p>
      </div>

      <div className="dashboard-buttons">

        <Link to="/TodaySummary" className="btn-card pink">
          <h3>Today Summary</h3>
          <p>View Project</p>
        </Link>

        <Link to="/AdminOne" className="btn-card green">
          <h3>Admin Dashboard</h3>
          <p>View Project</p>
        </Link>

        <Link to="/AdminTwo" className="btn-card purple">
          <h3>Dashboard</h3>
          <p>View Project</p>
        </Link>

      </div>

    </div>
  );
}

export default Projects;