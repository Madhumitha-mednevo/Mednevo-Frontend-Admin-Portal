import React, { ReactNode, useEffect, useState } from "react";
import { Header, NavBar } from "./molecules";
// import {
//   useProfileDataQuery,
//   useVerificationStatusQuery,
// } from "./redux/services";
import { AppRoutes } from "./routes";
import { Navigate, useNavigate } from "react-router-dom";
import { error } from "console";

interface AppNavBarsProps {
  children?: ReactNode;
}

export const AppNavBars: React.FC<AppNavBarsProps> = ({ children }) => {
  const navigate = useNavigate(); // React Router navigation hook
  const userId = localStorage.getItem("userId");

  // const { data: verificationStatus } = useVerificationStatusQuery(userId);

  // console.log(
  //   "Verification Status:",
  //   verificationStatus?.percentage_completion
  // );
  

  // useEffect(() => {
  
  //   if (verificationStatus) {
  //     if (verificationStatus.percentage_completion === 100) {
  //       setIsCentPercent(true);
  //     } else if (verificationStatus.percentage_completion !== 100) {
  //       // navigate(AppRoutes.doctorOnBoardingProgress);
  //     }
  //   }
    
  // }, [verificationStatus]);

  return (
    <div className="page-render-container">
      <div className="container-wrapper flex justify-between">
        <div className="pr-col-1">{ <NavBar />}</div>
        <div className="pr-col-2 flex-1">
          { <Header />}
          {children}
          <p className="text-center">&#169; All Rights Reserved</p>
        </div> 
      </div>
    </div>
  );
};
