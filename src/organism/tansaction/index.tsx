import React from "react";
import "./transaction.scss";
import { Link } from "react-router-dom";
import { RightArrow } from "../../utils/common/svgIcons";
import dummyProfile from '../../Assets/images/header/dummy-dotor-profile.png';

export const Transaction = () => {
  const servicesCard = [
    {
      title: "Refund Management",
      link: "",
    },
    {
      title: "Invoice Management",
      link: "",
    },
  ];

  const refundList = [
    {
      id: 1,
      username: "JohnDoe",
      email: "johndoe@example.com",
      issueType: "Payment Failure",
      refundAmount: "$50",
      transactionTime: "14:30",
      transactionDate: "2024-02-07",
      admin: "Admin1",
      state: "Approved",
    },
    {
      id: 2,
      username: "JaneSmith",
      email: "janesmith@example.com",
      issueType: "Duplicate Charge",
      refundAmount: "$75",
      transactionTime: "10:15",
      transactionDate: "2024-02-06",
      admin: "Admin2",
      state: "Pending",
    },
    {
      id: 3,
      username: "AliceBrown",
      email: "alicebrown@example.com",
      issueType: "Subscription Cancellation",
      refundAmount: "$100",
      transactionTime: "08:45",
      transactionDate: "2024-02-05",
      admin: "Admin3",
      state: "Rejected",
    },
  ];
  return (
    <div className="transaction-container">
      <div className="transaction-wrapper">
        <div className="billing-service-cards-container">
          {servicesCard?.map((res, ind) => {
            return (
              <Link to={res.link} key={res.title}>
                <div className="billing-service-card">
                  <div className="billing-service-card-wrapper">
                    <div className="col-1">
                      <p>{res.title}</p>
                    </div>
                    <div className="col-2">
                      <RightArrow />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="transaction-list-container">
        <div className="transaction-list-wrapper">
            <div className="title-wrapper"><h2>Transactions List</h2>
         
         <div className="btn-wrapper">
           <ul>
             <li>
               <button>All</button>
             </li>
             <li>
               <button>Paid</button>
             </li>
             <li>
               <button>Refund</button>
             </li>
             <li>
               <button>Cancelled</button>
             </li>
           </ul>
         </div></div>
            
          </div>

          <div className="transaction-list-wrapper">
            <div className="table-section">
              <table>
                <thead>
                  <tr>
                    <th>Transaction Id</th>
                    <th>User</th>
                    <th>Issue Type</th>
                    <th>Transacion Amount</th>
                    <th>Transaction Time</th>
                    <th>Transaction Date</th>
                    <th>Admin</th>
                    <th>State</th>
                  </tr>
                </thead>
                <tbody>
                  {refundList.map((data) => (
                    <tr key={data.id}>
                      <td>{data.id}</td>
                      <td>
                        <div className="user-info-wrapper">
                          <img src={dummyProfile}></img>
                          {data.username}
                        </div>
                      </td>
                      <td>{data.issueType}</td>
                      <td>{data.refundAmount}</td>
                      <td>{data.transactionTime}</td>
                      <td>{data.transactionDate}</td>
                      <td>{data.admin}</td>
                      <td>
                        <span
                          className={`status-styling ${data.state.toLowerCase()}`}
                        >
                          {data.state}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
