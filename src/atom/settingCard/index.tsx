import React from "react";
import './settingCard.scss';

interface InputProps {
    logo: React.ReactNode;
    title: string;
    description: string;
}

export const SettingCard = ({ logo, title, description }: InputProps) => {
  return (
    <div className="setting-card-container">
      <div className="setting-card-wrapper">
        <div className="logo-wrapper">
          {logo}
        </div>
        <h2>{title}</h2>
        <p>{description}</p>
        <button className="btn-wrapper">View Option</button>
      </div>
    </div>
  );
};
