import React from "react";
import "./medicalRecord.scss";
import {
  Add,
  Filter,
} from "../../utils/common/svgIcons";
import { Link } from "react-router-dom";
import dummyAvatatr from '../../Assets/images/header/profile-image-avatar.png'

export const MedicalRecord = () => {
  const getAppoitmentReqData = [
    {
      id: 1,
      patient_name: "John Doe",
      patient_profile_url: dummyAvatatr,
      doctor_name: "Dr. Smith",
      symptoms: "Fever, Cough",
      time_slot_end_time: "10:30 AM",
      date: "2025-02-01",
      status: "Completed",
    },
    {
      id: 2,
      patient_name: "Jane Doe",
      patient_profile_url: dummyAvatatr,
      doctor_name: "Dr. Brown",
      symptoms: "Headache, Nausea",
      time_slot_end_time: "12:00 PM",
      date: "2025-02-02",
      status: "Pending",
    },
    {
      id: 3,
      patient_name: "Emily Johnson",
      patient_profile_url: dummyAvatatr,
      doctor_name: "Dr. Wilson",
      symptoms: "Fatigue, Body Pain",
      time_slot_end_time: "03:45 PM",
      date: "2025-02-03",
      status: "Ongoing",
    },
  ];

  return (
    <div className="medical-record-container">
      <div className="medical-record-wrapper">
        <div className="title-section">
          <h2>Records List</h2>
          <div className="btn-wrapper">
            <button>
              <Filter />
              Filter
            </button>
            <Link to={""}>
              <Add />
              Add Medical
            </Link>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th>Patient Name</th>
              <th>Doctor Name</th>
              <th>Symptoms</th>
              <th>Time</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {getAppoitmentReqData.map((user) => (
              <tr key={user.id}>
                <td>
                  <div className="doctor-info">
                    <img src={user?.patient_profile_url} alt="Patient" />
                    {user?.patient_name}
                  </div>
                </td>
                <td> <div className="doctor-info">
                    <img src={user?.patient_profile_url} alt="Patient" />
                    {user?.doctor_name}
                  </div></td>
                <td>{user?.symptoms}</td>
                <td>{user?.time_slot_end_time}</td>
                <td>{user?.date}</td>
                <td>
                  <span
                    className={`status-styling ${user.status.toLowerCase()}`}
                  >
                    {user.status}
                  </span>
                </td>
                <td>
                  <Link to={""}>{"View Details >"}</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};