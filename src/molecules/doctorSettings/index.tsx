import React, { useState } from "react";
import "./doctorSettings.scss";
import { Select } from "../../atom";

export const DoctorSettings = () => {
  const [pageSwitch, setPageSwitch] = useState("commissionSetting");

  const switchSetting = (switchType: string) => {
    setPageSwitch(switchType);
  };
  return (
    <div className="doctor-settings-container">
      <div className="doctor-settings-wrapper">
        <h2>Doctor Settings</h2>
        <div className="sub-switcher-btn-wrapper">
          <button
            className={`custom-btn ${
              pageSwitch === "commissionSetting" ? "active" : ""
            }`}
            onClick={() => switchSetting("commissionSetting")}
          >
            Commission Settings
          </button>
          <button
            className={`custom-btn ${
              pageSwitch === "refunSetting" ? "active" : ""
            }`}
            onClick={() => switchSetting("refunSetting")}
          >
            Refund Settings
          </button>
        </div>

        <div className="comission-setting-container">
          <h2>Commission Settings</h2>
          <div className="form-content">
            <h3>Commission Structure</h3>
            <div className="form-content-wrapper">
              <p>
                Set the standard commission percentage deducted from doctors'
                earnings.
              </p>
              <Select
                label={""}
                value={""}
                options={[]}
                onChange={() => null}
                name={"hearAboutUs"}
                helperText={""}
                //   helperText={error.hearAboutUs || ""}
                //   error={error.hearAboutUs === "" ? false : !!error.hearAboutUs}
              />
            </div>
          </div>

          <div className="form-content">
            <h3>Service Based Commission</h3>
            <p>Define commission rates based on consultation types.</p>
            <div className="form-content-wrapper">
              <p>Video Consultations</p>
              <Select
                label={""}
                value={""}
                options={[]}
                onChange={() => null}
                name={"hearAboutUs"}
                helperText={""}
                //   helperText={error.hearAboutUs || ""}
                //   error={error.hearAboutUs === "" ? false : !!error.hearAboutUs}
              />
            </div>

            <div className="form-content-wrapper">
              <p>AI Booth</p>
              <Select
                label={""}
                value={""}
                options={[]}
                onChange={() => null}
                name={"hearAboutUs"}
                helperText={""}
                //   helperText={error.hearAboutUs || ""}
                //   error={error.hearAboutUs === "" ? false : !!error.hearAboutUs}
              />
            </div>

            <div className="form-content-wrapper">
              <p>In Clinic Visit</p>
              <Select
                label={""}
                value={""}
                options={[]}
                onChange={() => null}
                name={"hearAboutUs"}
                helperText={""}
                //   helperText={error.hearAboutUs || ""}
                //   error={error.hearAboutUs === "" ? false : !!error.hearAboutUs}
              />
            </div>
          </div>

          <div className="form-content">
            <h3>Payment Mode</h3>
            <div className="form-content-wrapper">
              <p>Option to schedule automated payouts</p>
              <Select
                label={""}
                value={""}
                options={[]}
                onChange={() => null}
                name={"hearAboutUs"}
                helperText={""}
                //   helperText={error.hearAboutUs || ""}
                //   error={error.hearAboutUs === "" ? false : !!error.hearAboutUs}
              />
            </div>

            <div className="form-content-wrapper">
              <p>Payment Period</p>
              <Select
                label={""}
                value={""}
                options={[]}
                onChange={() => null}
                name={"hearAboutUs"}
                helperText={""}
                //   helperText={error.hearAboutUs || ""}
                //   error={error.hearAboutUs === "" ? false : !!error.hearAboutUs}
              />
            </div>

            <div className="form-content-wrapper">
              <p>Processing Time</p>
              <Select
                label={""}
                value={""}
                options={[]}
                onChange={() => null}
                name={"hearAboutUs"}
                helperText={""}
                //   helperText={error.hearAboutUs || ""}
                //   error={error.hearAboutUs === "" ? false : !!error.hearAboutUs}
              />
            </div>
          </div>

          <div className="form-content">
            <h3>Instant Payments</h3>
            <div className="form-content-wrapper">
              <p>
                Option to enable or disable instant payouts for doctors, along
                with a fee structure.
              </p>
              <Select
                label={""}
                value={""}
                options={[]}
                onChange={() => null}
                name={"hearAboutUs"}
                helperText={""}
                //   helperText={error.hearAboutUs || ""}
                //   error={error.hearAboutUs === "" ? false : !!error.hearAboutUs}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
