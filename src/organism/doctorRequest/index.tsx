import React from "react";
import dummyprofile from "../../Assets/images/header/dummy-doctor-profile-2.png";
import {
  Editpen,
  Message,
  OnlyPhone,
  CancelButton,
  Tick,
} from "../../utils/common/svgIcons";
import "./doctorRequest.scss";

export const DoctorRequest = () => {
  return (
    <div className="doctor-request-container">
      <div className="doctor-request-wrapper">
        <div className="dr-col-1">
          <div className="doctor-deatils-card">
            <div className="doctor-deatils-card-wrapper">
              <img src={dummyprofile} />
              <h2>Dr. Casey Anthony</h2>
              <p>Cardiology</p>

              <div className="logo-container">
                <div className="logo-wrapper">
                  <OnlyPhone />
                </div>
                <div className="logo-wrapper">
                  <Message />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="dr-col-2">
          <div className="info-section">
            <div className="sub-title-section">
              {" "}
              <h2>Personal Information</h2>{" "}
            </div>

            <div className="info-wrapper">
              <div className="info-content">
                <h3>First Name</h3>
                <p>{"Sabarinathan"}</p>
              </div>

              <div className="info-content">
                <h3>Last Name</h3>
                <p>{"Nagarajan"}</p>
              </div>
            </div>
            <div className="info-wrapper">
              <div className="info-content">
                <h3>Email</h3>
                <p>{"sabarinathan@gmail.com"}</p>
              </div>

              <div className="info-content">
                <h3>Phone</h3>
                <p>{"954343443343"}</p>
              </div>
            </div>

            <div className="info-wrapper">
              <div className="info-content">
                <h3>Gender</h3>
                <p>{"Male"}</p>
              </div>

              <div className="info-content">
                <h3>Age</h3>
                <p>{"25"}</p>
              </div>
            </div>

            <div className="info-wrapper">
              <div className="info-content">
                <h3>Address</h3>
                <p>{"2118 Thornridge Cir. Syracuse, Connecticut 35624"}</p>
              </div>
            </div>
          </div>

          <div className="verification-deatils-container">
            <div className="verification-deatils-wrapper">
            <h2 className="table-title">Verify Doctor Details </h2>
              <div className="table-section">
                <table>
                  <thead>
                    <tr>
                      <th>Information Type</th>
                      <th>Entered Information</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
    
                    <tr>
                      <td>Speciality</td>
                      <td>Cardiology</td>
                      <td>
                        <button className="approve-btn">
                          <Tick />
                        </button>
                        <button className="reject-btn">
                          <CancelButton />
                        </button>
                        <button className="edit-btn">
                          <Editpen />
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>Credentials</td>
                      <td>Harvard Medical School</td>
                      <td>
                        <button className="approve-btn">
                          <Tick />
                        </button>
                        <button className="reject-btn">
                          <CancelButton />
                        </button>
                        <button className="edit-btn">
                          <Editpen />
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>Qualifications</td>
                      <td>MD, DM, FACC, FRCP, Phd</td>
                      <td>
                        <button className="approve-btn">
                          <Tick />
                        </button>
                        <button className="reject-btn">
                          <CancelButton />
                        </button>
                        <button className="edit-btn">
                          <Editpen />
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>Experience</td>
                      <td>8 Year of Experience</td>
                      <td>
                        <button className="approve-btn">
                          <Tick />
                        </button>
                        <button className="reject-btn">
                          <CancelButton />
                        </button>
                        <button className="edit-btn">
                          <Editpen />
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>License Number</td>
                      <td>112243</td>
                      <td>
                        <button className="approve-btn">
                          <Tick />
                        </button>
                        <button className="reject-btn">
                          <CancelButton />
                        </button>
                        <button className="edit-btn">
                          <Editpen />
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>License State</td>
                      <td>Texas</td>
                      <td>
                        <button className="approve-btn">
                          <Tick />
                        </button>
                        <button className="reject-btn">
                          <CancelButton />
                        </button>
                        <button className="edit-btn">
                          <Editpen />
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>NPI Number</td>
                      <td>12396969</td>
                      <td>
                        <button className="approve-btn">
                          <Tick />
                        </button>
                        <button className="reject-btn">
                          <CancelButton />
                        </button>
                        <button className="edit-btn">
                          <Editpen />
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>Language</td>
                      <td>English, French</td>
                      <td>
                        <button className="approve-btn">
                          <Tick />
                        </button>
                        <button className="reject-btn">
                          <CancelButton />
                        </button>
                        <button className="edit-btn">
                          <Editpen />
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>Attachments</td>
                      <td></td>
                      <td>
                        <button className="approve-btn">
                          <Tick />
                        </button>
                        <button className="reject-btn">
                          <CancelButton />
                        </button>
                        <button className="edit-btn">
                          <Editpen />
                        </button>
                      </td>
                    </tr>

                    <tr>
                      <td>Type of Service</td>
                      <td></td>
                      <td>
                        <button className="approve-btn">
                          <Tick />
                        </button>
                        <button className="reject-btn">
                          <CancelButton />
                        </button>
                        <button className="edit-btn">
                          <Editpen />
                        </button>
                      </td>
                    </tr>

                    <tr>
                      <td>Price Range</td>
                      <td></td>
                      <td>
                        <button className="approve-btn">
                          <Tick />
                        </button>
                        <button className="reject-btn">
                          <CancelButton />
                        </button>
                        <button className="edit-btn">
                          <Editpen />
                        </button>
                      </td>
                    </tr>

                    <tr>
                      <td>Service name</td>
                      <td></td>
                      <td>
                        <button className="approve-btn">
                          <Tick />
                        </button>
                        <button className="reject-btn">
                          <CancelButton />
                        </button>
                        <button className="edit-btn">
                          <Editpen />
                        </button>
                      </td>
                    </tr>

                    <tr>
                      <td>Description</td>
                      <td></td>
                      <td>
                        <button className="approve-btn">
                          <Tick />
                        </button>
                        <button className="reject-btn">
                          <CancelButton />
                        </button>
                        <button className="edit-btn">
                          <Editpen />
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="consolidation-btn-container">
            <button>Cancel</button>
            <button>Save & Verify Details</button>
          </div>
        </div>
      </div>
    </div>
  );
};
