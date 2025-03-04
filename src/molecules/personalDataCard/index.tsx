import React from "react";
import { Editpen } from "../../utils/common/svgIcons";
import './personalDataCard.scss'

export const PersonalDataCard = () => {
  return (
    <div className="info-section-container">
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
            <p>{"N"}</p>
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
            <p>{"o+"}</p>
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
            <p>{"USA"}</p>
          </div>

          <div className="info-content">
            <h3>City/Sate</h3>
            <p>{"Texas"}</p>
          </div>
        </div>
        <div className="info-wrapper">
          <div className="info-content">
            <h3>Postal Code</h3>
            <p>{6000000}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
