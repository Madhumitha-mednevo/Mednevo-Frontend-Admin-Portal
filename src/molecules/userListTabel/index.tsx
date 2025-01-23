import React, { useState } from "react";
import "./userListTabel.scss";

export const UserListTabel = () => {
  const [filterType, setFilterType] = useState<string>("all");

  const filterBtn = (filter: string) => {
    setFilterType(filter);
  };

  const tableData = [
    {
      name: "Dr. John Doe",
      email: "john.doe@example.com",
      role: "Doctor",
      createdAt: "2023-10-10",
      recentLogin: "2024-01-01",
      status: "Active",
    },
    {
      name: "Alice Johnson",
      email: "alice.johnson@example.com",
      role: "Patient",
      createdAt: "2023-08-20",
      recentLogin: "2024-01-15",
      status: "Inactive",
    },
    {
      name: "Bob Smith",
      email: "bob.smith@example.com",
      role: "Admin",
      createdAt: "2023-07-15",
      recentLogin: "2023-12-30",
      status: "Active",
    },
  ];

  const filteredData =
    filterType === "all"
      ? tableData
      : tableData.filter((data) => data.role.toLowerCase() === filterType);

  return (
    <div className="user-list-table-container">
      <div className="user-list-table-wrapper">
        <div className="title-section">
          <div className="filter-list-btn-list">
            <p className="title">User List</p>
            <ul>
              <li
                className={`filter-btn ${filterType === "all" ? "active" : ""}`}
                onClick={() => filterBtn("all")}
              >
                All
              </li>
              <li
                className={`filter-btn ${
                  filterType === "doctor" ? "active" : ""
                }`}
                onClick={() => filterBtn("doctor")}
              >
                Doctors
              </li>
              <li
                className={`filter-btn ${
                  filterType === "patient" ? "active" : ""
                }`}
                onClick={() => filterBtn("patient")}
              >
                Patients
              </li>
              <li
                className={`filter-btn ${
                  filterType === "admin" ? "active" : ""
                }`}
                onClick={() => filterBtn("admin")}
              >
                Admin
              </li>
            </ul>
          </div>
          <div>
            <button className="add-btn">+ Add</button>
          </div>
        </div>

        <div className="table-section">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Created At</th>
                <th>Recent Login</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((data, index) => (
                <tr key={index}>
                  <td>{data.name}</td>
                  <td>{data.email}</td>
                  <td>
                    <div className="user-type">{data.role}</div>
                  </td>
                  <td>{data.createdAt}</td>
                  <td>{data.recentLogin}</td>
                  <td>
                    <span
                      className={`status-styling ${data.status.toLowerCase()}`}
                    >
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
