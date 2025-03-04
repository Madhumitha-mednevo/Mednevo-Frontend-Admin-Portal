import React from "react";
import { PaymentCard } from "../../atom";
import { DollerWithBg, Rejected, Tick, TickWithBg, TotalRefund } from "../../utils/common/svgIcons";
import dummyProfile from "../../Assets/images/header/profile-avatar-xxl.png";
import "./refundRequest.scss"
import { SandClock } from "../../common/svgIcons";

export const RefundRequest = () => {
  const paymentCardData = [
    {
      cardIcon: <TotalRefund />,
      cardTitle: "Total Refund Request",
      detailedAmt: "1,234",
    },
    {
      cardIcon: <TickWithBg />,
      cardTitle: "Approved Requests",
      detailedAmt: "789",
    },
    {
      cardIcon: <SandClock />,
      cardTitle: "Pending Requests",
      detailedAmt: "300",
    },
    {
      cardIcon: <Rejected />,
      cardTitle: "Rejected Requets",
      detailedAmt: "145",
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
    <div className="refund-request-conatiner">
      <div className="refund-request-wrapper">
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

        <div className="refund-mng-log">
          <div className="refund-mng-log-wrapper">
            <div>
              <h2>All Refund Requests</h2>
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
