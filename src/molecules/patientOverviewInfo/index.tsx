import React from "react";
import dummyAvatatr from '../../Assets/images/header/profile-image-avatar.png'
import { Message, OnlyPhone, Video } from "../../utils/common/svgIcons";
import './patientOverviewInfo.scss';

export const PatientOverviewInfo = () => {

    const patientName = "John Doe";
    const age = "35";
    const gender = "Male";
    const tierType = "Gold";
    return(
        <div className="patient-overview-info-container">
            <div className="patient-overview-info-wrapper">
            <div className="patient-overview-info-content">
              <div className="info-card">
                <div className="image-wrapper">
                  <img src={dummyAvatatr} alt="Patient" />
                </div>
                <div className="patient-personal-info">
                  <p>{patientName}</p>
                  <p>{age} yrs, {gender}</p>
                </div>
                
              </div>
              <div className="tier-type-wrapper">
                  <p>{tierType}</p>
                </div>
              <div className="btn-wrapper-container">
                <div className="btn-row-1">
                <button className="btn-wrapper">Remove</button>
                <button className="btn-wrapper">Terminate</button>
                </div>
              
                <button className="btn-wrapper">Deactivate User</button>
              </div>
            </div>

          </div>
        </div>
    )
}