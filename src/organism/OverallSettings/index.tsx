import React from "react";
import "./OverallSettings.scss";
import { Settings } from "../../utils/common/svgIcons";
import { SettingCard } from "../../atom";

export const OverAllSettings = () => {
  
  const settingsData = [
    {
      logo: <Settings />,
      title: "General Settings",
      description:
        "Manage your account settings, including email, password, and notifications. Sync schedules and manage appointments with real-time updates."
    },
    {
      logo: <Settings />,
      title: "Privacy Settings",
      description:
        "Control your privacy settings, including who can see your personal information and activity."
    },
    {
      logo: <Settings />,
      title: "Notification Settings",
      description:
        "Choose your notification preferences and control the delivery method of notifications."
    },
    {
      logo: <Settings />,
      title: "Language Preferences",
      description:
        "Set your preferred language for the app interface and notifications."
    }
  ];

  return (
    <div className="overallsetting-container">
      <div className="overallsetting-wrapper">
        {settingsData.map((setting, index) => (
          <SettingCard
            key={index}
            logo={setting.logo}
            title={setting.title}
            description={setting.description}
          />
        ))}
      </div>
    </div>
  );
};
