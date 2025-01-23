import React from "react";
import { Doctor, RightArrow, User, UserSetting } from "../../common/svgIcons";
import { InlineServiceCard } from "../../atom";
import './userSelection.scss';
import brandLogo from "../../Assets/images/home/truvita-logo.png";

export const UserSelection = (()=>{

    const inlineCardData = [
        {
          serviceIcon: <Doctor />,
          rightArrowIcon: <RightArrow />,
          serviceName: "Super Admin",
          to: "/login?role=superAdmin",
        },
        {
          serviceIcon: <User />,
          rightArrowIcon: <RightArrow />,
          serviceName: "Admin",
          to:"/login?role=admin" ,
        },
       
      ];
       return(
        <>
        <div className="login-Header-container">
        <div className="login-header-container-wrapper">
          <div className="brand-logo-img">
            <img src={brandLogo} />
          </div>
        </div>
      </div>
        <div className="user-selection-container">
          <div className="user-selection-wrapper">
            <h2>Select User</h2>
          {inlineCardData.map((data) => {
              return (
                <InlineServiceCard
                  key={data.serviceName}
                  serviceIcon={data.serviceIcon}
                  rightArrowIcon={data.rightArrowIcon}
                  serviceName={data.serviceName}
                  to={data.to}
                />
              );
            })}
             </div>
        </div>
        </>
       )
})