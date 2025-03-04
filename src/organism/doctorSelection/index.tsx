import React from "react";
import { StepperComp } from "../../atom";
import { Search } from "../../utils/common/svgIcons";
import dummyProfile from '../../Assets/images/header/profile-image-avatar.png'

export const DoctorSelection = (()=>{

    const doctorList = [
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
    return(
        <div className="doctor-selection-container">
            <div className="doctor-selection-wrapper">
                <StepperComp/>

                 <div className="doctor-list-container">
                          <div className="title-section">
                            <h2>Select Doctor</h2>
                            <div className="input-wrp">
                              <input type="text" placeholder="Search for doctors" />
                              <span className="search-icon">
                                <Search />
                              </span>
                            </div>
                          </div>
                          <div className="doctor-list-wrapper">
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
                                  {doctorList.map((data, index) => (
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
    )
})