import React from "react";
import {
  Editpen,
  LocationPin,
  Message,
  OnlyPhone,
  Video,
} from "../../utils/common/svgIcons";
import dummyAvarathar from "../../Assets/images/header/dummy-dotor-profile.png";
import "./doctorOverview.scss";
import { OverviewSwitcher } from "../../molecules";

export const DoctorOverview = () => {
  const status = "confirmed";
  return (
    <div className="doctor-overview-conatiner">
      <div className="doctor-verview-wrapper">
        <div className="app-row-1-col-1">
          <div className="patient-info">
            <div className="image-wrapper">
              <img src={dummyAvarathar} alt="Patient" />
            </div>
            <div className="info-content">
              <p>{"Sabarinathan N"}</p>
              <p>Cardiology</p>
              <p>
                {/* {new Date().getFullYear() -
                  new Date(
                    doctor_details?.doctor_experience
                  ).getFullYear()}{" "} */}
                55 Years
              </p>
              <p>
                <span>
                  <LocationPin />
                </span>
                Location Unavailable
              </p>
            </div>
            <div className="tier-type">
              <p>{"Active User"}</p>
            </div>
            <div className="icon-container">
              <div className="icon-wrapper">
                <OnlyPhone />
              </div>
              <div className="icon-wrapper">
                <Message />
              </div>
              <div className="icon-wrapper">
                <Video />
              </div>
            </div>
          </div>
        </div>

        <div className="info-section-container">
          <div className="info-section">
            <div className="sub-title-section">
              {" "}
              <h2>Personal Information</h2>{" "}
              {/* <div className="edit-info-btn" onClick={() => null}>
                    Edit <Editpen />
                  </div> */}
            </div>

            <div className="info-wrapper">
              <div className="info-content">
                <h3>First Name</h3>
                <p>{"sabarinathan"}</p>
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
                <p>{"9597846623"}</p>
              </div>
            </div>
            <div className="info-wrapper">
              <div className="info-content">
                <h3>Blood Group</h3>
                <p>{"O+"}</p>
              </div>

              <div className="info-content">
                <h3>Gender</h3>
                <p>{"Male"}</p>
              </div>
            </div>
          </div>

          <div className="info-section">
            <div className="info-wrapper">
              <div className="info-content">
                <h3>Country</h3>
                <p>{"India"}</p>
              </div>

              <div className="info-content">
                <h3>City/Sate</h3>
                <p>{"Upadate State"}</p>
              </div>
            </div>
            <div className="info-wrapper">
              <div className="info-content">
                <h3>Postal Code</h3>
                <p>{600100}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="info-section-container">
          <div className="info-section">
            <div className="sub-title-section">
              {" "}
              <h2>Doctor Service Details</h2>{" "}
              {/* <div className="edit-info-btn" onClick={() => null}>
                    Edit <Editpen />
                  </div> */}
            </div>

            <div className="info-wrapper">
              <div className="info-content">
                <h3>Speciality</h3>
                <p>{"Cardiology"}</p>
              </div>

              <div className="info-content">
                <h3>Credentials</h3>
                <p>{"Harvard Medical School"}</p>
              </div>
            </div>
            <div className="info-wrapper">
              <div className="info-content">
                <h3>Qualifications</h3>
                <p>{"MD, DM, FACC, FRCP, Phd"}</p>
              </div>

              <div className="info-content">
                <h3>NPI Number</h3>
                <p>{"1263656854"}</p>
              </div>
            </div>
            <div className="info-wrapper">
              <div className="info-content">
                <h3>License State</h3>
                <p>{"Texas"}</p>
              </div>

              <div className="info-content">
                <h3>License Number</h3>
                <p>{"112233"}</p>
              </div>
            </div>
          </div>

          {/* <div className="info-section">
                <div className="info-wrapper">
                  <div className="info-content">
                    <h3>Country</h3>
                    <p>{"India"}</p>
                  </div>

                  <div className="info-content">
                    <h3>City/Sate</h3>
                    <p>{ "Upadate State"}</p>
                  </div>
                </div>
                <div className="info-wrapper">
                  <div className="info-content">
                    <h3>Postal Code</h3>
                    <p>{600100}</p>
                  </div>
                </div>
              </div> */}
        </div>
      </div>

      <div className="switcher-container">
        <OverviewSwitcher />
      </div>
    </div>
  );
};
