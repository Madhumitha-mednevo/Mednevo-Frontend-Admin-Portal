import React, { useState } from "react";
import {
  CommissionRate,
  DollerWithBg,
  Payouts,
  PendingPayouts,
} from "../../../utils/common/svgIcons";
import { PaymentCard } from "../../../atom";
import dummyProfile from "../../../Assets/images/header/dummy-dotor-profile.png";
import "./earningAndPayment.scss";

export const DoctorEarningAndPayments = () => {
  const [switchState, setSwitchData] = useState("overview");

  const paymentCardData = [
    {
      cardIcon: <DollerWithBg />, 
      cardTitle: "Total Refund Processed", 
      detailedAmt: "25"
    },
    {
      cardIcon: <Payouts />, 
      cardTitle: "Total Refund Amount", 
      detailedAmt: "$1,500"
    },
    {
      cardIcon: <PendingPayouts />, 
      cardTitle: "Refund Rate", 
      detailedAmt: "4% Refund Rate "
    },
    {
      cardIcon: <CommissionRate />, 
      cardTitle: "Average Refund Time", 
      detailedAmt: "3 Days"
    },
  ];

  const refundList = [
    {
      id: "TXN001",
      username: "John Doe",
      email: "johndoe@example.com",
      issueType: "Payment Failure",
      refundAmount: "$50",
      transactionTime: "14:30",
      transactionDate: "2024-02-07",
      admin: "Admin1",
      state: "Approved",
    },
    {
      id: "TXN002",
      username: "Jane Smith",
      email: "janesmith@example.com",
      issueType: "Duplicate Charge",
      refundAmount: "$75",
      transactionTime: "10:15",
      transactionDate: "2024-02-06",
      admin: "Admin2",
      state: "Pending",
    },
    {
      id: "TXN003",
      username: "Alice Brown",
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
    <div className="appointement-sub-container">
      <div className="appoitment-sub-wrapper">
        <h2>Doctor Earnings Management</h2>
        <div className="btn-wrapper">
          <button 
            onClick={() => setSwitchData("overview")} 
            className={`custom-btn-wrapper ${switchState === "overview" ? "active" : ""}`}
          >
            Earnings Overview
          </button>
          <button 
            onClick={() => setSwitchData("history")} 
            className={`custom-btn-wrapper ${switchState === "history" ? "active" : ""}`}
          >
            Payment History
          </button>
        </div>

        {switchState === "overview" ? (
          <div className="earning-overview-container">
            <div className="wallet-cards-container">
              {paymentCardData.map((res, index) => (
                <PaymentCard
                  key={index}
                  cardIcon={res.cardIcon}
                  cardTitle={res.cardTitle}
                  detailedAmt={res.detailedAmt}
                />
              ))}
            </div>

            <div className="recent-transaction-list">
              <h2>Recent Transactions</h2>
              <div className="recent-transaction-list-wrapper">
                {[...refundList].splice(0, 3).map((transaction) => (
                  <div key={transaction.id} className="recent-transaction-card">
                    <div className="recent-transaction-wrapper">
                      <div className="patient-chief-info">
                        <img src={dummyProfile} alt="Patient" />
                        <p>{transaction.username}</p>
                      </div>
                      <div className="speciality">
                        <p>{transaction.issueType}</p>
                      </div>
                      <div>
                        <p>{transaction.transactionDate}</p>
                        <p>Date of Information</p>
                      </div>
                      <div>
                        <p>{transaction.transactionTime}</p>
                        <p>Time of Payment</p>
                      </div>
                      <div>
                        <p>{transaction.refundAmount}</p>
                        <p>Platform Charges</p>
                      </div>
                      <div>
                        <p>{transaction.state}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="payment-history-container">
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
                          <img src={dummyProfile} alt="Profile" />
                          {data.username}
                        </div>
                      </td>
                      <td>{data.issueType}</td>
                      <td>{data.refundAmount}</td>
                      <td>{data.transactionTime}</td>
                      <td>{data.transactionDate}</td>
                      <td>{data.admin}</td>
                      <td>
                        <span className={`status-styling ${data.state.toLowerCase()}`}>
                          {data.state}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
