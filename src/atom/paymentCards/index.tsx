import React from "react";
import "./paymentCards.scss";

interface PaymentCardProps {
  cardIcon: React.ReactNode;
  cardTitle: string;
  detailedAmt: string | number;
}

export const PaymentCard: React.FC<PaymentCardProps> = ({ cardIcon, cardTitle, detailedAmt }) => {
  return (
    <div className="wallet-card-wrapper">
      <div className="wallet-card-row-1">
        <div className="icon-wrapper">{cardIcon}</div>
        <div className="card-title">
          <span>{cardTitle}</span>
        </div>
      </div>
      <div className="wallet-detail-amt">
        <span>{detailedAmt}</span>
      </div>
    </div>
  );
};
