import React, { FC } from "react";
import "./userListTabel.scss";
import { Link } from "react-router-dom";
import { AppRoutes } from "../../routes";

interface User {
  id: number;
  username: string;
  email: string;
  roles: { name: string }[];
  created_at: string;
  last_login: string;
  status: string;
}

interface UserListTabelProps {
  userList: User[];
}

export const UserListTabel: FC<UserListTabelProps> = ({ userList }) => {
  return (
    <div className="user-list-table-container">
      <div className="user-list-table-wrapper">
        <div className="title-section">
          <div className="filter-list-btn-list">
            <p className="title">User List</p>
          </div>
          <div>
            <button className="add-btn">+ Add</button>
          </div>
        </div>

        <div className="table-section">
        <table>
  <thead>
    <tr>
      <th>Username</th>
      <th>Email</th>
      <th>Created At</th>
      <th>Last Login</th>
      <th>Status</th>
    </tr>
  </thead>
  <tbody>
    {userList?.map((data) => (
      <tr key={data.id}>
        <td>
          <Link to={AppRoutes.patientOverview}>{data.username}</Link>
        </td>
        <td>{data.email}</td>
        <td>{data.created_at}</td>
        <td>{data.last_login}</td>
        <td>
          <span className={`status-styling ${data.status.toLowerCase()}`}>
            {data.status}
          </span>
        </td>
      </tr>
    ))}
  </tbody>
</table>

        </div>
      </div>
    </div>
  );
};
