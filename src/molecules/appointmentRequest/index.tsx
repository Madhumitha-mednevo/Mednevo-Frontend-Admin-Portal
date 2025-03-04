import React, { useEffect, useState } from "react";
import {
  Calender,
  CancelButton,
  ClockTimer,
  LocationPin,
  Tick,
  TotalAppointment,
} from "../../utils/common/svgIcons";
import "./appointmentRequest.scss";
import dummyAvatar from "../../Assets/images/header/profile-image-avatar.png";
import dayjs from "dayjs";
import { Modal, notification } from "antd";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/slices/auth";

interface PatientDetails {
  first_name: string;
  last_name: string;
  date_of_birth: string;
  gender: string;
  country: string;
}

interface TimeSlotDetails {
  from_date: string;
  start_time: string;
  end_time: string;
}

interface AppointmentRequestData {
  appointment_id: string;
  profile_picture_url?: string;
  patient_details: PatientDetails;
  location: string;
  symptoms: string;
  placeOfVisit: string;
  time_slot_details: TimeSlotDetails;
}

export const AppointmentRequests: React.FC = () => {
  const doctorId = localStorage.getItem("userId") || "";
  const [requestList, setRequestList] = useState<AppointmentRequestData[]>([]);
  const [selectedAppointmentId, setSelectedAppointmentId] = useState<
    string | null
  >(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [rejectSelectedId, setRejectSelectedId] = useState<string>("");
  const [rejectReason, setRejectReason] = useState<string>("");
  const [isOverlayOpen, setIsOverlayOpen] = useState(false);

  const calculateAge = (birthDate: string): number => {
    const today = dayjs();
    const birthDay = dayjs(birthDate);
    return today.diff(birthDay, "year");
  };

  const showModal = (appId: string) => {
    setSelectedAppointmentId(appId);
    setIsModalVisible(true);
  };

  const handleApprove = async () => {
    if (!selectedAppointmentId) return;
    try {
      notification.success({
        message: "Success",
        description: "Appointment successfully approved!",
      });
    } catch (error) {
      notification.error({
        message: "Error",
        description: "Failed to approve the appointment.",
      });
    } finally {
      setIsModalVisible(false);
      setSelectedAppointmentId(null);
    }
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setSelectedAppointmentId(null);
  };

  const handleOpenOverlayModel = (appId: string) => {
    setRejectSelectedId(appId);
    setIsOverlayOpen(true);
  };
  const isMobileView = useSelector(
    (state: RootState) => state.view.isMobileView
  );

  return (
    <div className="app-request-container">
       <h2>Appointment Requests </h2>
      <div className="app-request-wrapper">
        {requestList?.map((data) =>
          isMobileView ? (
            <div className="app-request-record-card" key={data.appointment_id}>
              <div className="patient-info-wrapper">
                <div className="image-section">
                  <img
                    src={data.profile_picture_url || dummyAvatar}
                    alt="Patient"
                  />
                </div>
                <div className="patient-info">
                  <p>{`${data.patient_details.first_name} ${data.patient_details.last_name}`}</p>
                  <p>
                    {calculateAge(data.patient_details.date_of_birth)} yrs,{" "}
                    {data?.patient_details.gender}
                  </p>
                  <p className="flex items-center">
                    <span className="mr-1">
                      <LocationPin />
                    </span>
                    {data.patient_details.country}
                  </p>
                </div>
              </div>

              <div className="symptom-info text-center">
                <p>Symptoms</p>
                <p>{data.symptoms}</p>
              </div>
              <div className="patient-preferred-date text-center">
                <p>Preferred Date</p>
                <p>{data.time_slot_details.from_date}</p>
              </div>
              <div className="patient-preferred-time text-center">
                <p>Preferred Time</p>
                <p>
                  {`${data.time_slot_details.start_time} - ${data.time_slot_details.end_time}`}
                </p>
              </div>
              <div className="icon-container">
                <div className="icon-wrapper-calender">
                  <TotalAppointment />
                </div>
                <div className="icon-wrapper-cancel">
                  <CancelButton />
                </div>
                <div
                  className="icon-wrapper-tick"
                  onClick={() => showModal(data.appointment_id)}
                >
                  <Tick />
                </div>
              </div>
            </div>
          ) : (
            <div
              className="mbk-app-request-container"
              key={data.appointment_id}
            >
              <div className="mbk-app-request-wrapper">
                <div className="card-row-1">
                  <img
                    src={data.profile_picture_url || dummyAvatar}
                    alt={`${data.patient_details.first_name}'s profile`}
                    className="patient-image"
                  />
                  <div className="patient-info">
                    <h3>{`${data.patient_details.first_name} ${data.patient_details.last_name}`}</h3>
                    <p>
                      {calculateAge(data.patient_details.date_of_birth)} yrs,{" "}
                      {data.patient_details.gender}
                    </p>
                    <p>Doctor Consultation</p>
                  </div>
                </div>

                <div className="card-row-2">
                  <p>
                    Diagnosis: <span>{data.symptoms}</span>
                  </p>

                  <div className="timing-wrapper">
                    <div className="timing-btn">
                      <ClockTimer />
                      <span>{`${data.time_slot_details.start_time} - ${data.time_slot_details.end_time}`}</span>
                    </div>
                    <div className="timing-btn">
                      <Calender />
                      <span>{data.time_slot_details.from_date}</span>
                    </div>
                  </div>
                </div>

                <div className="horizontal-line"></div>

                <div className="card-row-3">
                  <div className="btn-section">
                    <button
                      className="action-btn calender-btn"
                      title="Schedule"
                      onClick={() =>
                        console.log("Calendar clicked for", data.appointment_id)
                      }
                    >
                      <Calender />
                    </button>

                    <button
                      className="action-btn cancel-btn"
                      title="Reject"
                      onClick={() =>
                        handleOpenOverlayModel(data.appointment_id)
                      }
                    >
                      <CancelButton />
                    </button>

                    <button
                      className="action-btn tick-btn"
                      title="Accept"
                      onClick={() => showModal(data.appointment_id)}
                    >
                      <Tick />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )
        )}
      </div>

      <Modal
        title="Approve Appointment"
        visible={isModalVisible}
        onOk={handleApprove}
        onCancel={handleCancel}
        okText="Confirm"
        cancelText="Cancel"
      >
        <p>Are you sure you want to approve this appointment?</p>
      </Modal>
    </div>
  );
};
