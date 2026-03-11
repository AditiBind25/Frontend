import React, { useEffect, useState } from "react";
import axios from "axios";
import StudentSidebar from "./StudentSidebar";

const ApplicationStatus = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/student/applications", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setApplications(res.data);
      } catch (err) {
        console.error("Failed to fetch applications", err);
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, []);

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading Applications...</span>
      </div>
    </div>
  );

  return (
    <div className="d-flex bg-light min-vh-100">
      <StudentSidebar />
      <div className="flex-grow-1 p-4 overflow-auto">
        <div className="container-fluid">
          <div className="mb-5">
            <h2 className="fw-extrabold text-dark mb-1">Application Track</h2>
            <p className="text-secondary">Keep an eye on your submission status and interview calls.</p>
          </div>

          {applications.length === 0 ? (
            <div className="card border-0 shadow-sm rounded-4 p-5 text-center bg-white">
              <div className="display-1 text-muted opacity-25 mb-4 px-4"><i className="fas fa-paper-plane"></i></div>
              <h4 className="fw-bold text-dark">No Active Applications</h4>
              <p className="text-secondary mb-0">You haven't applied to any internships yet. Start exploring and apply today!</p>
            </div>
          ) : (
            <div className="row g-4">
              {applications.map((app) => (
                <div key={app._id} className="col-12">
                  <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white hover-shadow-lg transition">
                    <div className="card-body p-4">
                      <div className="d-flex flex-column flex-md-row justify-content-between gap-3">
                        <div className="d-flex gap-4">
                          <div className="bg-primary bg-opacity-10 text-primary rounded-4 d-flex align-items-center justify-content-center flex-shrink-0" style={{ width: "80px", height: "80px" }}>
                            <i className="fas fa-briefcase fs-3"></i>
                          </div>
                          <div>
                            <h4 className="fw-bold text-dark mb-1">{app.internship?.title}</h4>
                            <p className="text-muted mb-2"><i className="fas fa-building me-2"></i>{app.internship?.company?.companyName || "Verified Company"}</p>
                            <div className="d-flex gap-2 flex-wrap">
                              <span className="badge bg-light text-secondary border px-3 py-2 rounded-pill small">{app.internship?.type}</span>
                              <span className="badge bg-light text-secondary border px-3 py-2 rounded-pill small"><i className="far fa-clock me-1"></i>{app.internship?.duration}</span>
                            </div>
                          </div>
                        </div>

                        <div className="text-md-end d-flex flex-column justify-content-center gap-2">
                          <div><StatusPill status={app.status} /></div>
                          <small className="text-muted fw-bold">Submitted on {new Date(app.createdAt).toLocaleDateString('en-GB')}</small>
                        </div>
                      </div>

                      {/* Interview Details (Conditional Rendering) */}
                      {app.status === "Interview Scheduled" && app.interview && (
                        <div className="mt-4 p-4 bg-info bg-opacity-10 rounded-4 border border-info border-opacity-25">
                          <div className="d-flex align-items-center gap-3 mb-3">
                            <div className="bg-info text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: "40px", height: "40px" }}>
                              <i className="fas fa-video"></i>
                            </div>
                            <h5 className="fw-bold text-info mb-0">Interview Details</h5>
                          </div>
                          <div className="row g-3">
                            <div className="col-sm-6 col-md-3">
                              <small className="text-muted d-block fw-bold text-uppercase x-small">Date</small>
                              <span className="fw-bold">{new Date(app.interview.date).toLocaleDateString('en-GB')}</span>
                            </div>
                            <div className="col-sm-6 col-md-3">
                              <small className="text-muted d-block fw-bold text-uppercase x-small">Time</small>
                              <span className="fw-bold">{app.interview.time}</span>
                            </div>
                            <div className="col-sm-6 col-md-3">
                              <small className="text-muted d-block fw-bold text-uppercase x-small">Mode</small>
                              <span className="badge bg-info text-white rounded-pill">{app.interview.mode}</span>
                            </div>
                            <div className="col-sm-6 col-md-3">
                              <small className="text-muted d-block fw-bold text-uppercase x-small">Notes</small>
                              <span className="text-dark small">{app.interview.notes || "No extra notes provided."}</span>
                            </div>
                          </div>
                          <div className="mt-3 text-end">
                            <a href={app.interview.location} target="_blank" rel="noreferrer" className="btn btn-info text-white fw-bold rounded-pill px-4 btn-sm">Join Interview Meeting</a>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const StatusPill = ({ status }) => {
  let classes = "badge rounded-pill px-4 py-2 border shadow-sm ";
  switch (status) {
    case "Selected": classes += "bg-success text-white border-success"; break;
    case "Rejected": classes += "bg-danger text-white border-danger"; break;
    case "Interview Scheduled": classes += "bg-info text-white border-info"; break;
    case "Shortlisted": classes += "bg-warning text-dark border-warning"; break;
    default: classes += "bg-light text-primary border-primary border-opacity-25";
  }
  return <span className={classes + " fw-extrabold text-uppercase small"}>{status || "Applied"}</span>;
};

export default ApplicationStatus;
