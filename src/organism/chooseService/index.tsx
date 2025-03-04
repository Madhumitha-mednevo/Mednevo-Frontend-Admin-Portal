import React from "react";
import { Link } from "react-router-dom";
import './chooseService.scss'
import { AppRoutes } from "../../routes";

export const ChooseService = () => {
  return (
    <div className="choose-service-container">
      <div className="choose-service-wrapper">
        <h2>Pick a service for your Patient</h2>

        <div className="choose-service-cards-container">
          <div className="choose-service-card">
            <div className="choose-service-card-wrapper">
                <p><Link to={""}>AI Booth</Link></p>
            </div>
          </div>

          <div className="choose-service-card">
            <div className="choose-service-card-wrapper">
                <p><Link to={AppRoutes.patientList}>Doctor Consultation</Link></p>
            </div>
          </div>

         

        </div>
        <Link to={""} className="cofirm-btn">Confirm Selected Member</Link>
      </div>
    </div>
  );
};
