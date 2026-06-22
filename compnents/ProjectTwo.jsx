import "./ProjectTwo.css";

function ProjectTwo() {
  return (
    <div className="projecttwo-container">

      <aside className="projecttwo-sidebar">

        <div className="projecttwo-logo">
          <h2>Health+</h2>
        </div>

        <ul className="projecttwo-menu">
          <li>🏠 Dashboard</li>
          <li>📄 Health Reports</li>
          <li>💊 Prescription</li>
          <li>📅 Appointments</li>
          <li>📋 Medical History</li>
          <li>🧪 Upcoming Tests</li>
          <li>⚙ Settings</li>
        </ul>

        <div className="projecttwo-logout">
          Logout
        </div>

      </aside>

      <main className="projecttwo-main">

        <div className="projecttwo-topbar">

          <input
            type="text"
            placeholder="Search Transactions"
            className="projecttwo-search"
          />

          <div className="projecttwo-profile">

            <img
              src="https://i.pravatar.cc/100"
              alt="profile"
            />

            <div>
              <h4>Jerry Jacob</h4>
              <p>jerryjacob@gmail.com</p>
            </div>

          </div>

        </div>

        <div className="projecttwo-header">
          <h1>Dashboard</h1>
          <p>Welcome back, Jerry</p>
        </div>

        <div className="projecttwo-chart-section">

          <div className="projecttwo-chart-card">
            <h3>Statistics</h3>

            <div className="projecttwo-chart-placeholder">
              Chart Area
            </div>
          </div>

          <div className="projecttwo-appointment-card">

            <h4>Book Your Next Appointment</h4>

            <div className="projecttwo-doctor">

              <img
                src="https://i.pravatar.cc/60"
                alt=""
              />

              <div>
                <h5>Charles De Lock</h5>
                <p>Cardiologist</p>
              </div>

            </div>

            <button>
              Book Appointment
            </button>

          </div>

        </div>

        <div className="projecttwo-health-section">

          <div className="projecttwo-health-card">
            <h4>Heart Rate</h4>
            <h2>72 BPM</h2>
          </div>

          <div className="projecttwo-health-card">
            <h4>Blood Sugar</h4>
            <h2>110 mg/dl</h2>
          </div>

          <div className="projecttwo-health-card">
            <h4>Blood Pressure</h4>
            <h2>118/78 mmHg</h2>
          </div>

        </div>

      </main>

    </div>
  );
}

export default ProjectTwo;