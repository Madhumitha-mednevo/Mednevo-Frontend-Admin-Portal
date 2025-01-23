import React from "react";
import { AppointmentTrend, EarningAnalysis, VerificationStats } from "../../molecules";
import './home.scss'

export const DashBoard = () => {
  return (
    <div className="home-page-container">
      <div className="home-page-wrapper">
        <div className="home-col-1">
          <div className="count-cards-container">
            <div className="count-cards-individual-container">
              <h2>Total Users</h2>
              <div className="cards-wrapper">
                <div className="card-container">
                  <div className="card-wrapper">
                    <p>Patients</p>
                    <p>2,345</p>
                  </div>
                </div>

                <div className="card-container">
                  <div className="card-wrapper">
                    <p>Doctors</p>
                    <p>120</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="count-cards-individual-container">
              <h2>Appointments</h2>

              <div className="cards-wrapper">
                <div className="card-container">
                  <div className="card-wrapper">
                    <p>Total</p>
                    <p>350</p>
                  </div>
                </div>

                <div className="card-container">
                  <div className="card-wrapper">
                    <p>Pending</p>
                    <p>45</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="count-cards-individual-container">
              <div className="row-1">
                {" "}
                <h2>Revenue Earned</h2>
              </div>
              <div className="row-2">
                {" "}
                <p>$1,200</p>{" "}
              </div>
            </div>
            <div className="count-cards-individual-container">
              <h2>Support Tickets</h2>

              <div className="cards-wrapper">
                <div className="card-container">
                  <div className="card-wrapper">
                    <p>Open</p>
                    <p>12</p>
                  </div>
                </div>

                <div className="card-container">
                  <div className="card-wrapper">
                    <p>Resolved</p>
                    <p>58</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="trend-graph-conatiner">
          <VerificationStats/>
          </div>
        </div>
        <div className="home-col-2">
            <div className="row-wrapper">
            <AppointmentTrend/> 
            </div>
            <div className="row-wrapper">
            <EarningAnalysis/> 
            </div>
        </div>
      </div>
    </div>
  );
};
