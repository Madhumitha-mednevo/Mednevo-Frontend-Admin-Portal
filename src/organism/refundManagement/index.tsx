import React from "react";
import {
  AiBooth,
  AiDoctor,
  Appointment,
  DollerWithBg,
  RightArrow,
} from "../../utils/common/svgIcons";
import { InlineServiceCard, PaymentCard } from "../../atom";
import { Link } from "react-router-dom";
import "./refundManagement.scss";
import dummyProfile from "../../Assets/images/header/profile-avatar-xxl.png";

export const RefundManagement = () => {
  const servicesCard = [
    {
      title: "Refund Requests",
      link: "",
    },
    {
      title: "Refund Logs",
      link: "",
    },
    {
      title: "Refund Settings",
      link: "",
    },
  ];

  const paymentCardData = [
    {
      cardIcon: <DollerWithBg />,
      cardTitle: "Total Refund Processed",
      detailedAmt: "25",
    },
    {
      cardIcon: <DollerWithBg />,
      cardTitle: "Total Refund Amount",
      detailedAmt: "$1,500",
    },
    {
      cardIcon: <DollerWithBg />,
      cardTitle: "Refund Rate",
      detailedAmt: "4% Refund Rate ",
    },
    {
      cardIcon: <DollerWithBg />,
      cardTitle: "Average Refund Time",
      detailedAmt: "3 Days",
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
    <div className="refund-mng-container">
      <div className="refund-mng-wrapper">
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

        <div className="revenue-details-cards-container">
          <div className="earning-wallet-cards">
            <div className="wallet-cards-container">
              {paymentCardData.map((res) => {
                return (
                  <PaymentCard
                    cardIcon={res.cardIcon}
                    cardTitle={res.cardTitle}
                    detailedAmt={res.detailedAmt}
                  />
                );
              })}
            </div>
          </div>
        </div>

        <div className="refund-mng-log">
          <div className="refund-mng-log-wrapper">
            <div>
              <h2>Refund Logs</h2>
            </div>
            <div className="table-section">
              <table>
                <thead>
                  <tr>
                    <th>Transaction Id</th>
                    <th>User</th>
                    <th>Issue Type</th>
                    <th>Refund Amount</th>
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
