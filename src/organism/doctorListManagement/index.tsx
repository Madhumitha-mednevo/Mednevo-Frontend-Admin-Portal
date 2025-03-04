import React, { useState } from "react";
import "./doctorListMangement.scss";
import {
  Appointment,
  AppointmentRequest,
  RightArrow,
} from "../../utils/common/svgIcons";
import { AppointmentRequestList, DoctorListTable } from "../../molecules";

export const DoctorListManagement = () => {
  const [activeComponent, setActiveComponent] = useState("doctorList");
  const doctorId = localStorage.getItem("userId") || "";

  const serviceWSwitchHandle = (component: string) => {
    setActiveComponent(component);
  };

  return (
    <div className="doctorList-manager-container">
      <div className="doctor-list-manager-wrapper">
        <div className="appointment-btn-wrapper">
          <div
            className={`inline-service-card-container ${
              activeComponent === "doctorList" ? "active" : ""
            }`}
            onClick={() => serviceWSwitchHandle("doctorList")}
          >
            <div className="template-wrapper">
              <div className="row-1">
                <div className="icon-wrapper">
                  <Appointment />
                </div>
                <div className="text-wrapper">
                  <p>Doctor List</p>
                </div>
                <div className="arrow-wrapper">
                  <RightArrow />
                </div>
              </div>
            </div>
          </div>

          <div
            className={`inline-service-card-container ${
              activeComponent === "request" ? "active" : ""
            }`}
            onClick={() => serviceWSwitchHandle("request")}
          >
            <div className="template-wrapper">
              <div className="row-1">
                <div className="icon-wrapper">
                  <AppointmentRequest />
                </div>
                <div className="text-wrapper">
                  <p>Appointment Request</p>
                </div>
                <div className="arrow-wrapper">
                  <RightArrow />
                </div>
              </div>
            </div>
          </div>
        </div>
{
    activeComponent === "doctorList" ? (
        <DoctorListTable/>
    ): <AppointmentRequestList/>
}
      
      </div>
    </div>
  );
};
