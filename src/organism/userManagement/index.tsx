import React from "react";
import { InlineServiceCard } from "../../atom";
import {
  Appointment,
  Doctor,
  PatientRecordsInActive,
  RightArrow,
  User,
  UserSetting,
} from "../../common/svgIcons";
import { UserCount, UserListTabel } from "../../molecules";
import './userMangeMent.scss'
import { useUserListQuery } from "../../redux/services/userManagement";

export const UserManagement = () => {

  const {data:userDataList} = useUserListQuery("patient");
  
  const inlineCardData = [
    {
      serviceIcon: <Doctor />,
      rightArrowIcon: <RightArrow />,
      serviceName: "Doctor Management",
      to: "",
    },
    {
      serviceIcon: <User />,
      rightArrowIcon: <RightArrow />,
      serviceName: "Patient Management ",
      to: "",
    },
    {
      serviceIcon: <UserSetting />,
      rightArrowIcon: <RightArrow />,
      serviceName: "Admin Management",
      to: "",
    },
  ];
  return (
    <div className="user-manangement-container">
      <div className="user-management-wrapper">

        <div className="um-row-1">
          <div className="um-row-1-wrapper">
            <UserCount />
          </div>
        </div>

        <div className="um-row-3">
          <div className="um-row-3-wrapper">
            <UserListTabel userList={userDataList}/>
          </div>
        </div>
      </div>
    </div>
  );
};
