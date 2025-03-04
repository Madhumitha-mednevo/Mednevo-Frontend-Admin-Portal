import React, { useState } from "react";
import { EarningAnalysis } from "../eraningAnalysisyReport";
import { DoctorEarningAndPayments } from "../doctorDetailsSubPages";
import './overviewPageSwitcher.scss';
import { EarningWallet } from "../earningWallet";
import { Appointments } from "../appointments";
import { Prescription } from "../prescription";
import { PatientRecordList } from "../patientsRecordList";
import { DoctorSettings } from "../doctorSettings";

export const OverviewSwitcher = () => {
  const [activePage, setActivePage] = useState<string>("Overview");

  const renderContent = () => {
    switch (activePage) {
      case "Overview":
        return <EarningWallet/>;
      case "Earnings & Payments":
        return <DoctorEarningAndPayments />;
      case "Appointments":
        return <Appointments/>;
      case "Prescriptions":
        return <Prescription/>
      case "Patient Records":
        return <PatientRecordList/>
      case "Settings":
        return <DoctorSettings/>;
      case "Feedbacks":
        return <div>Feedbacks Content</div>;
      default:
        return <DoctorEarningAndPayments />;
    }
  };

  return (
    <div className="overview-switcher-conatiner">
      <div className="overview-switcher-wrapper">
        <div className="btn-section">
          <ul className="btn-list-wrapper">
            {["Overview", "Earnings & Payments", "Appointments", "Prescriptions", "Patient Records", "Settings", "Feedbacks"].map((item) => (
              <li key={item}>
                <button className={`tag-btn ${activePage === item ? "active" : ""}`} onClick={() => setActivePage(item)}>
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="children-page-wrapper">{renderContent()}</div>
      </div>
    </div>
  );
};
