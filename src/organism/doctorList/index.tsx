import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./doctorList.scss";
import { useDoctorListQuery, useDoctorOverviewMutation } from "../../redux/services";
import { AppRoutes } from "../../routes"; 
import  dummyProfile from '../../Assets/images/header/profile-avatar-xxl.png'
import { toast } from "react-toastify";


export const DoctorList = () => {
  const { data: doctorList } = useDoctorListQuery({});

  const navigate = useNavigate();

  const [postDoctor] = useDoctorOverviewMutation() 

  const loadDoctorToSesssion = async (doctorId: string | number) => {
    try {
      await postDoctor(doctorId);
      navigate(AppRoutes.doctorSlotOverview);
      toast.success("Doctor loaded successfully!");
    } catch (error) {
      console.error("Error loading doctor:", error);
      toast.error("Failed to load doctor. Please try again.");
    }
  };
  

  return (
    <div className="doctor-list-container">
      <div className="doctor-list-wrapper">
        <div className="table-section">
          <table>
            <thead>
              <tr>
                <th>Doctor Name</th>
                <th>Doctor ID</th>
                <th>Specialty</th>
                <th>Experience (Years)</th>
                <th>License State</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {doctorList?.map((doctor: any) => (
                <tr key={doctor.id}>
                  <td>
                    <div className="chief-info-wrapper">
                      <img src={doctor.doctor_profile_url || dummyProfile} alt="Doctor Profile" />
                      <Link to={AppRoutes.doctorOverview}>{doctor.doctor_name}</Link>
                    </div>
                  </td>
                  <td>{doctor.id}</td>
                  <td>{doctor.specialty}</td>
                  <td>{doctor.experience}</td>
                  <td>{doctor.license_state}</td>
                  <td>
                    <div className="action-btn-wrapper">
                      <button className="action-btn-view">View Profile</button>
                      <button className="action-btn-select" onClick={() => loadDoctorToSesssion(doctor.user.id)}>Select</button>
                    </div>
                  </td>
                </tr>
              )) || <tr><td colSpan={6}>No doctors available</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
