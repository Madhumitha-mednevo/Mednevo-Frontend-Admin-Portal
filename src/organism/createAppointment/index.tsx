import React from "react";
import { Search } from "../../utils/common/svgIcons";
import dummyProfile from "../../Assets/images/header/profile-image-avatar.png";
import "./createAppointment.scss";
import { StepperComp } from "../../atom";

export const CreateAppointment = () => {

  const patientList = [
    {
      userId: 70668,
      username: "Todd Packer",
      userProfile: dummyProfile,
      phoneNumber: "(505) 555-0125",
      gender: "Female",
      age: "40",
    },
    {
      userId: 70669,
      username: "Michael Scott",
      userProfile: dummyProfile,
      phoneNumber: "(505) 555-0147",
      gender: "Male",
      age: "45",
    },
  ];

  return (
    <div className="create-app-container">
      <div className="create-app-wrapper">
        
         <StepperComp/>
        <div className="patient-list-container">
          <div className="title-section">
            <h2>Select Patient</h2>
            <div className="input-wrp">
              <input type="text" placeholder="Search for Patients" />
              <span className="search-icon">
                <Search />
              </span>
            </div>
          </div>
          <div className="patient-list-wrapper">
            <div className="table-section">
              <table>
                <thead>
                  <tr>
                    <th>Username</th>
                    <th>User ID</th>
                    <th>Phone Number</th>
                    <th>Gender</th>
                    <th>Age</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {patientList.map((data, index) => (
                    <tr key={index}>
                      <td>
                        <div className="user-info-wrapper">
                          <img src={data.userProfile} alt="Profile" />
                          {data.username}
                        </div>
                      </td>
                      <td>{data.userId}</td>
                      <td>{data.phoneNumber}</td>
                      <td>{data.gender}</td>
                      <td>{data.age}</td>
                      <td>
                        <div className="action-btn-wrapper">
                        <button className="view-btn">View</button>
                        <button className="select-btn">Select</button>
                        </div>
                       
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
