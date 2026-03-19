import React from 'react';
import './about.css';

const About = () => {
  return (
    <div className="about-container">
      <div className="about-card">
        <h1 className="about-title">About the Project</h1>
        <p className="about-description">
          Welcome to the <strong>Student Management System</strong>. This platform is designed to streamline the administration 
          of student records, offering an intuitive and seamless interface to manage student data efficiently. 
        </p>
        <p className="about-description">
          Built with React, Firebase, and modern design principles, it provides lightning-fast data updates, robust state management, 
          and an aesthetic UI for a pleasant user experience.
        </p>
        <div className="about-features">
          <div className="feature-item">
            <span role="img" aria-label="hub" style={{fontSize: "2.5rem"}}>🏫</span>
            <h3>Centralized Hub</h3>
            <p>All student information stored securely in one structured database.</p>
          </div>
          <div className="feature-item">
            <span role="img" aria-label="lightning" style={{fontSize: "2.5rem"}}>⚡</span>
            <h3>Real-time Sync</h3>
            <p>Powered by Firebase Realtime Database for instant synchronization.</p>
          </div>
          <div className="feature-item">
            <span role="img" aria-label="art" style={{fontSize: "2.5rem"}}>🎨</span>
            <h3>Modern UI</h3>
            <p>Sleek and responsive layouts for desktop and mobile users alike.</p>
          </div>
        </div>
        <div className="about-footer">
          <p>Created with Santanu</p>
        </div>
      </div>
    </div>
  )
}

export default About;