import React from "react";
import { Link } from "react-router-dom";
import { Blood, Heartrate, OxygenLevel, Temparature } from "../../utils/common/svgIcons";
import './patientHealthMetrics.scss'

export const PatientHealthMetrics = () => {
  return (
    <div className="patient-health-info-container">
      <div className="title-section">
        <p>Health Metrics</p>
        <Link to="#">View All &gt;</Link>
      </div>
      <div className="health-monitor-info-cards">
        <div className="health-card">
          <div className="title-section">
            {" "}
            <div className="icon-wrapper">
              <Heartrate />
            </div>{" "}
            <span>Heart Rate</span>
          </div>

          <p>89 BPM</p>
        </div>
        <div className="health-card">
          <div className="title-section">
            <div className="icon-wrapper">
              <Blood />
            </div>{" "}
            <span>Blood Pressure</span>
          </div>

          <p>120/80</p>
        </div>
        <div className="health-card">
          <div className="title-section">
            {" "}
            <div className="icon-wrapper">
              <Temparature />
            </div>{" "}
            <span>Temperature</span>
          </div>

          <p>98°F</p>
        </div>
        <div className="health-card">
          <div className="title-section">
            <div className="icon-wrapper">
              <OxygenLevel />
            </div>{" "}
            <span>Oxygen Level</span>
          </div>

          <p>94%</p>
        </div>
      </div>
    </div>
  );
};
