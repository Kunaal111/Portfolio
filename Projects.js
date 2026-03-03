import React from "react";

function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>

      <div className="card">
        <h3>Hotel Booking System</h3>
        <p>
          Built full-stack booking platform using HTML, CSS, JavaScript,
          Node.js, Express, and Oracle DB with authentication and real-time
          booking.
        </p>
      </div>

      <div className="card">
        <h3>Safety Helmet for Mining Workers (IoT)</h3>
        <p>
          IoT-based safety system with environmental sensors and real-time
          hazard detection.
        </p>
      </div>

      <div className="card">
        <h3>Heart Disease Prediction Model</h3>
        <p>
          Machine Learning model using Python, Pandas, NumPy,
          scikit-learn achieving 85% accuracy.
        </p>
      </div>
    </section>
  );
}

export default Projects;