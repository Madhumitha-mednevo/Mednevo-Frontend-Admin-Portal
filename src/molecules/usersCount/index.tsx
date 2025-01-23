import React from "react";
import './userCount.scss';

export const UserCount = () => {
  const userCountData = [
    {
      typeOfUser: "patinet",
      count: "100",
    },
    {
      typeOfUser: "doctor",
      count: "25",
    },
    {
        typeOfUser: "doctor",
        count: "25",
      },
      {
        typeOfUser: "doctor",
        count: "25",
      },
  ];

  return (
    <div className="user-count-data-cards-container">
      <div className="user-count-data-cards-wrapper">
        <div className="col-1">
            <h2>No of Users</h2>
            <div className="user-count-cards">
          {userCountData.map((data) => {
            return (
              <div className="user-count-card-container" key={data.count}>
                <div className="user-card-wrapper">
                  <div className="card-title">
                    <h2>{data.typeOfUser}</h2>
                  </div>
                  <div className="card-count">
                    <p>{data.count}</p>
                  </div>
                </div>
              </div>
            );
          })}
          </div>
        </div>

        <div className="col-2">
            <h2>Status of Users</h2>
            <div className="user-count-cards">
          {/* card-1 */}
          <div className="user-count-card-container" key={"1"}>
            <div className="user-card-wrapper">
              <div className="card-title">
                <h2>{"Active Users"}</h2>
              </div>
              <div className="card-count">
                <p>{2000}</p>
              </div>
            </div>
          </div>

           {/* card-2 */}
           <div className="user-count-card-container" key={"2"}>
              <div className="user-card-wrapper">
                <div className="card-title">
                  <h2>{"Inactive Users"}</h2>
                </div>
                <div className="card-count">
                  <p>{250}</p>
                </div>
              </div>
            </div>
            </div>
        </div>
      </div>
    </div>
  );
};
