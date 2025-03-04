import React from "react";
import dummyProfile from "../../Assets/images/header/profile-image-avatar.png";
import { Editpen, Rejected, Tick } from "../../utils/common/svgIcons";
import './doctorVerification.scss'
import { useDoctorVerificationQuery } from "../../redux/services";

export const DoctorVerification = () => {

const {data:getVerificationPendingList} = useDoctorVerificationQuery({});
console.log("gueueueure",getVerificationPendingList)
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
    <div className="doctor-verification-container">
      <div className="doctor-verification-wrapper">
        <h2>Verify Doctor Details </h2>

        <div className="table-section">
              <table>
                <thead>
                  <tr>
                    {/* <th>Username</th>
                    <th>User ID</th>
                    <th>Phone Number</th> */}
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
                        <button className="approve-btn"><Tick/> </button>
                        <button className="cancel-btn"><Rejected/></button>
                        <button className="edit-btn"><Editpen/></button>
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
