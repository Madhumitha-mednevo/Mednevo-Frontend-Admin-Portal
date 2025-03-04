import React from "react";
import './serviceSelection.scss';
import { StepperComp } from "../../atom";

export const ServiceSelection = () => {
  return (
    <div className="service-selection-container">
      <div className="service-selection-wrapper">
        <StepperComp/>
        <div className="service-list-card-container">
          <h2>Pick a service for your Patient</h2>

          <div className="service-card-section">
            <div className="service-card">
              <div className="service-card-wrapper">
                <p>AI Booth</p>
              </div>
            </div>

            <div className="service-card">
              <div className="service-card-wrapper">
                <p>AI Doctor</p>
              </div>
            </div>

            <div className="service-card">
              <div className="service-card-wrapper">
                <p>Doctor Consultation</p>
              </div>
            </div>
          </div>

          <button className="cnim-btn">Confirm Selected Member</button>
        </div>
      </div>
    </div>
  );
};
