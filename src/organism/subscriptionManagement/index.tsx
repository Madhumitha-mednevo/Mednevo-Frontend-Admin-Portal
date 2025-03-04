import React from "react";
import { Add, ListPoint } from "../../utils/common/svgIcons";
import { Link } from "react-router-dom";
import "./subscriptionManagement.scss";

export const SubscriptionManagement = () => {
  const planeCardData = [
    {
      title: "Free Plan",
      benifits: [
        "Limited access to general consultations",
        "AI Doctor ",
        "Limited health record access",
      ],
    },
    {
      title: "Premium Plan",
      benifits: [
        "Unlimited Consultation",
        "AI Doctor access ",
        "24/7 Video  Consultation ",
        "Health Monitoring",
        "Diet & Wellness Plan",
      ],
    },
  ];
  return (
    <div className="sub-mng-container">
      <div className="sub-mng-wrapper">
        <div className="sub-mng-row-1">
          <div className="cards-conatiner">
            <h2>Free Plan Users</h2>
            <div className="user-card-container-wrapper">
              <div className="user-card-container card-1">
                <div className="use-card-wrapper">
                  <div className="card-content">
                    <p>Active Free Users</p>
                    <p>2097</p>
                  </div>
                </div>
              </div>
              <div className="user-card-container card-2">
                <div className="use-card-wrapper">
                  <div className="card-content">
                    <p>Inactive Free Users</p>
                    <p>342</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="cards-conatiner">
            <h2>Premium Plan Users</h2>
            <div className="user-card-container-wrapper">
              <div className="user-card-container card-1">
                <div className="use-card-wrapper">
                  <div className="card-content">
                    <p>Active Premium Users</p>
                    <p>2097</p>
                  </div>
                </div>
              </div>
              <div className="user-card-container card-2">
                <div className="use-card-wrapper">
                  <div className="card-content">
                    <p>Inactive Premium Users</p>
                    <p>342</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="cards-conatiner">
            <h2>Total User Status</h2>
            <div className="user-card-container-wrapper">
              <div className="user-card-container card-1">
                <div className="use-card-wrapper">
                  <div className="card-content">
                    <p>Active Users</p>
                    <p>2097</p>
                  </div>
                </div>
              </div>
              <div className="user-card-container card-2">
                <div className="use-card-wrapper">
                  <div className="card-content">
                    <p>Inactive Users</p>
                    <p>342</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="sub-mng-row-2">
          <h2 className="planes-title">All Planes</h2>

          <div className="plane-cards-container">
            <div className="panels-cards-wrapper">
              {planeCardData.map((res) => {
                return (
                  <div className="panel-card" key={res.title}>
                    <div className="panel-card-wrapper">
                      <div className="panel-card-content">
                        <div className="title-section">
                          <h2 className="title-content">{res.title}</h2>
                        </div>

                        <div className="benifits-list">
                          <ul>
                            {res.benifits.map((res) => {
                              return (
                                <li key={res}>
                                  <ListPoint />
                                  {res}
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                      <div className="btn-section">
                        <Link to={""}>Edit Plan</Link>
                      </div>
                    </div>
                  </div>
                );
              })}
              <div className="panel-card spl-panel-card">
                <div className="panel-card-wrapper">
                  <div className="panel-card-content">
                    <div className="edit-section spl-edit-card">
                      <Link to={""}>
                        <Add />
                      </Link>
                      <p>Add Plan</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>  
      </div>
    </div>
  );
};
