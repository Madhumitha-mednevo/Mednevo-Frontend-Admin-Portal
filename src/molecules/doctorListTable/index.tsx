import React from "react";
import { useUserListQuery } from "../../redux/services";
import "./doctorListTable.scss";
import dayjs from "dayjs";

export const DoctorListTable = () => {
  const { data: userDataList, isLoading, isError } = useUserListQuery("doctor");
  const calculateExp = (birthDate: string): number => {
    const today = dayjs();
    const birthDay = dayjs(birthDate);
    return today.diff(birthDay, "year");
  };
  return (
    <div className="table-section">
      {isLoading && <p>Loading...</p>}
      {isError && <p>Error loading user data.</p>}
      {userDataList && (
        <table>
          <thead>
            <tr>
              <th>Doctor Name</th>
              <th>Email</th>
              <th>Speciality</th>
              <th>Experience</th>
              <th>Services</th>
              <th></th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {userDataList?.map((user: any) => (
              <tr key={user.id}>
                <td>
                  <div className="doctor-info">
                    <img src={`https://api.truvitacare.com${user?.doctor_profile_url}`} alt=""></img>
                    {user?.username}
                  </div>
                </td>
                <td>{user?.email}</td>
                <td>{user?.specialty}</td>
                <td>{calculateExp(user?.experience_start_date)}</td>
                <td>{`${user.virtual_services[0]},${user.virtual_services[1]}`}</td>
                <td></td>
                <td>
                  <span
                    className={`status-styling ${user.status.toLowerCase()}`}
                  >
                    {user.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

