import React from "react";
import { usePatientListQuery, useSelectPatientMutation } from "../../redux/services";
import { Link, useNavigate } from "react-router-dom";
import { AppRoutes } from "../../routes";
import "./patientList.scss";
import dummyProfile from '../../Assets/images/header/profile-image-avatar.png'
import { toast } from 'react-toastify';

export const PatientList = () => {
  const { data: patientList } = usePatientListQuery({});

  const [selectPatientMutation] = useSelectPatientMutation({});
  const navigate = useNavigate();
  const selectPatient = async (id: string | number) => {
    try {
      await selectPatientMutation(id);
      navigate(AppRoutes.doctorList);
    } catch (error) {
      console.error("Error selecting patient:", error);
      toast.error("Failed to select patient. Please try again.");
    }
  };
  
  return (
    <div className="patient-list-container">
      <div className="patient-list-wrapper">
        <div className="table-section">
          <table>
            <thead>
              <tr>
                <th>Username</th>
                <th>User Id</th>
                <th>Phone Number</th>
                <th>Gender</th>
                <th>Age</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {patientList?.map((data: any) => (
                <tr key={data.id}>
                  <td>
                    
                    <div className="chief-info-wrapper">
                      <img src={data.patient_profile_url || dummyProfile} />
                      <Link to={AppRoutes.patientOverview}>
                        {data.first_name + data.last_name}
                      </Link>
                    </div>
                  </td>
                  <td>{data.id}</td>
                  <td>{data.phone_number}</td>
                  <td>{data.gender}</td>
                  <td>{data.age}</td>
                  <td>
                    <div className="action-btn-wrapper">
                      <button className="action-btn-view">View User</button>
                      <button className="action-btn-select"  onClick={() => selectPatient(data.id)}>Select</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
