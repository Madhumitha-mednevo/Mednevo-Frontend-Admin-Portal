import React from "react";
import "./userCount.scss";
import { ProfileDoubleHead, UserWithMinus, UserWithTick } from "../../utils/common/svgIcons";

export const UserCount = () => {
  const userCountData = [
    {
      typeOfCount: "Total Users",
      count: "3468",
      logo:<ProfileDoubleHead/>
    },
    {
      typeOfCount: "Active Users",
      count: "2098",
      logo: <UserWithTick/>
    },
    {
      typeOfCount: "In-Active Users",
      count: "895",
      logo: <UserWithMinus/>
    },
  ];

  return (
    <div className="user-count-data-cards-container">
      <div className="user-count-data-cards-wrapper">
        <div className="col-1">
          <div className="user-count-cards">
            {userCountData.map((data) => {
              return (
                <div className="user-count-card-container" key={data.count}>
                  <div className="user-card-wrapper">
                    <div className="card-title">
                    <div className="logo-wrapper">{data.logo}</div><h2>{data.typeOfCount}</h2>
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
      </div>
    </div>
  );
};
