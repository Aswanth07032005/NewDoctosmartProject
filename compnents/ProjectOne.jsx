
import { Container, Row, Col, Card } from "react-bootstrap";
import "./ProjectOne.css";

function ProjectOne() {
  return (
    <div className="dashboard-wrapper">
      {/* Sidebar */}
      <div className="sidebar">
        <ul>
          <li>Home</li>
          <li>Patient</li>
          <li>Department</li>
          <li>Reports</li>
          <li>ART</li>
          <li>Scheduler</li>
          <li>Billing</li>
          <li>Systems</li>
        </ul>

        <div className="sidebar-footer">
          <div>Task</div>
          <div>Account</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <Container fluid>
          <h1 className="welcome-text">Welcome!</h1>
          <p className="summary-text">Today's Summary</p>

          <Row className="mt-4">
            {/* Cards */}
            <Col lg={6}>
              <Row>
                <Col md={6} className="mb-3">
                  <Card className="dashboard-card inbox">
                    <Card.Body>
                      <h6>My Inbox</h6>
                      <h2>0</h2>
                    </Card.Body>
                  </Card>
                </Col>

                <Col md={6} className="mb-3">
                  <Card className="dashboard-card announce">
                    <Card.Body>
                      <h6>Announcements</h6>
                      <h2>0</h2>
                    </Card.Body>
                  </Card>
                </Col>

                <Col md={6} className="mb-3">
                  <Card className="dashboard-card arrival">
                    <Card.Body>
                      <h6>Patient Arrivals</h6>
                      <h2>0</h2>
                    </Card.Body>
                  </Card>
                </Col>

                <Col md={6} className="mb-3">
                  <Card className="dashboard-card licence">
                    <Card.Body>
                      <h6>User With Expired Licences</h6>
                      <h2>0</h2>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </Col>

            {/* Graph */}
            <Col lg={6}>
              <Card className="graph-card">
                <Card.Body>
                  <svg width="100%" height="180">
                    <polyline
                      points="0,160 80,145 130,85 220,60 320,20"
                      fill="none"
                      stroke="#333"
                      strokeWidth="2"
                    />
                  </svg>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Notification */}
          <h4 className="notification-title">
            Expiring Cryo Notification
          </h4>

          <Row className="mt-3">
            <Col md={4} className="mb-3">
              <Card>
                <Card.Body>
                  <h6>Embryo</h6>

                  <div className="notify-box">
                    <span>Due for Annual Renewal</span>
                    <strong>62</strong>
                  </div>

                  <div className="notify-box">
                    <span>Due for Storage Expiry</span>
                    <strong>0</strong>
                  </div>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4} className="mb-3">
              <Card>
                <Card.Body>
                  <h6>Sperm</h6>

                  <div className="notify-box">
                    <span>Due for Annual Renewal</span>
                    <strong>13</strong>
                  </div>

                  <div className="notify-box">
                    <span>Due for Storage Expiry</span>
                    <strong>0</strong>
                  </div>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4} className="mb-3">
              <Card>
                <Card.Body>
                  <h6>Oocyte</h6>

                  <div className="notify-box">
                    <span>Due for Annual Renewal</span>
                    <strong>0</strong>
                  </div>

                  <div className="notify-box">
                    <span>Due for Storage Expiry</span>
                    <strong>0</strong>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
}

export default ProjectOne;