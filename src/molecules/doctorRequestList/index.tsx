import React from "react";
import { CancelButton, Tick, TotalAppointment } from "../../common/svgIcons";
import './appointmentRequestList.scss';

export const AppointmentRequestList = () => {
  return (
    <div className="appointment-request-list">
      <table className="appointment-table">
        <thead>
          <tr>
            <th>Doctor Name</th>
            <th>Speciality</th>
            <th>Experience</th>
            <th>Date</th>
            <th>Status</th>
            <th>Action Buttons</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <div className="doctor-info">
                <img src="" alt="Profile" className="profile-image" />
                <p>John Doe</p>
              </div>
            </td>
            <td>Dermatologist</td>
            <td>7 Years Exp</td>
            <td>02/11/23</td>
            <td>Verified</td>
            <td>
              <div className="action-buttons">
                <button className="action-btn" onClick={() => null}>
                  <TotalAppointment />
                </button>
                <button className="action-btn" onClick={() => null}>
                  <CancelButton />
                </button>
                <button className="action-btn" onClick={() => null}>
                  <Tick />
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};
