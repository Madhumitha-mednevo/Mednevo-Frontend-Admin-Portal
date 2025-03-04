import React from "react";
import {
  PatientHealthMetrics,
  PatientOverviewInfo,
  PersonalDataCard,
} from "../../molecules";
import {
  CreateAppointment,
  Doctor,
  Doller,
  Invoice,
  MedicalRecordActive,
  Message,
  Pill,
  Prescription,
  RightArrow,
  SubscriptionPlane,
} from "../../utils/common/svgIcons";
import { User, UserSetting } from "../../common/svgIcons";
import { InlineServiceCard } from "../../atom";
import "./patientOverview.scss";

export const PatientOverview = () => {
  const patientCardData = [
    {
      logo: <Invoice />,
      title: "User’s Invoices",
    },
    {
      logo: <SubscriptionPlane />,
      title: "Subscription Plan",
    },
    {
      logo: <CreateAppointment />,
      title: "Create Appointment",
    },
    {
      logo: <Doller />,
      title: "Create Credits",
    },
    {
      logo: <MedicalRecordActive />,
      title: "Medical records",
    },
    {
      logo: <Prescription />,
      title: "Prescriptions",
    },
  ];

  const inlineCardData = [
    {
      serviceIcon: <Doctor />,
      serviceName: "Doctor Management",
      to: "",
      data:"23"
    },
    {
      serviceIcon: <User />,
      serviceName: "Patient Management ",
      to: "",
      data:"19"
    },
    {
      serviceIcon: <UserSetting />,
      serviceName: "Admin Management",
      to: "",
      data:"$43.77"
    },
  ];
  return (
    <div className="patient-overview-container">
      <div className="patient-overview-wrapper">
        <div className="pa-ov-row-1">
          <div className="col-1">
            <PatientOverviewInfo />
          </div>
          <div className="col-2">
            {inlineCardData.map((data) => {
              return (
                <div className="patient-deatils-card" key={data.serviceName}>
                  <div className="patient-details-card-wrapper">
                    <div className="card-row-1">
                      <div className="logo-wrapper">{data.serviceIcon}</div>
                      <p className="title-section">{data.serviceName}</p>
                      <div className="">
                        <RightArrow />
                      </div>
                    </div>
                    <div className="card-row-2">
                        <p>{data.data}</p>
                    </div>
                  </div>
                </div>
              );
            })}
             <div className="patient-deatils-card" key={1}>
                  <div className="patient-details-card-wrapper">
                    <div className="card-row-1">
                      <div className="logo-wrapper"><Pill/></div>
                      <p className="title-section">{"Pill Reminder"}</p>
                      <div className="">
                        <RightArrow />
                      </div>
                    </div>
                    <div className="card-row-2">
                        {/* <p>{data.data}</p> */}
                    </div>
                  </div>
                </div>
          </div>
          <div className="col-3">
            {patientCardData?.map((res) => {
              return (
                <div className="patient-info-card-container" key={res.title}>
                  <div className="patient-info-card">
                    <div className="patient-info-card-wrapper">
                      <div className="logo-wrapper">{res.logo}</div>

                      <p>{res.title}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="pa-ov-row-2">
          <div className="col-1">
            <PersonalDataCard />
          </div>
          <div className="col-2">
            <PatientHealthMetrics />
          </div>
        </div>
      </div>
    </div>
  );
};
