import React, { useState } from "react";
import { AppointmentListCard } from "../../atom";
import { Appointment, AppointmentRequest, RightArrow } from "../../utils/common/svgIcons";
import { AppointmentRequests } from "../appointmentRequest";
import "./appointments.scss"; // Use plain SCSS import

interface TimeSlotDetails {
  from_date: string;
  start_time: string;
  end_time: string;
  is_booked: boolean;
}

interface PatientDetails {
  first_name: string;
  last_name: string;
  country: string;
  gender: string;
  date_of_birth: string;
}

interface AppointmentData {
  id: number;
  appointment_id: string;
  patient_email: string;
  profile_picture_url: string;
  time_slot_details: TimeSlotDetails;
  symptoms: string;
  doctor: number;
  status: string;
  notes: string;
  meeting_link: string;
  patient_details: PatientDetails;
}

export const Appointments: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState("confirmed");
  const [activeComponent, setActiveComponent] = useState("appointment");
  const doctorId = localStorage.getItem("userId") || "";

  // Dummy appointment data
  const dummyAppointments: AppointmentData[] = [
    {
      id: 1,
      appointment_id: "APPT-001",
      patient_email: "john.doe@example.com",
      profile_picture_url: "https://via.placeholder.com/150",
      time_slot_details: {
        from_date: "2025-02-12",
        start_time: "10:00 AM",
        end_time: "10:30 AM",
        is_booked: true,
      },
      symptoms: "Fever, Cough",
      doctor: 101,
      status: "confirmed",
      notes: "Follow-up required",
      meeting_link: "https://video-call-link.com/appointment-1",
      patient_details: {
        first_name: "John",
        last_name: "Doe",
        country: "USA",
        gender: "Male",
        date_of_birth: "1990-05-15",
      },
    },
    {
      id: 2,
      appointment_id: "APPT-002",
      patient_email: "jane.smith@example.com",
      profile_picture_url: "https://via.placeholder.com/150",
      time_slot_details: {
        from_date: "2025-02-13",
        start_time: "11:00 AM",
        end_time: "11:30 AM",
        is_booked: true,
      },
      symptoms: "Headache, Fatigue",
      doctor: 102,
      status: "completed",
      notes: "Prescribed medication",
      meeting_link: "https://video-call-link.com/appointment-2",
      patient_details: {
        first_name: "Jane",
        last_name: "Smith",
        country: "UK",
        gender: "Female",
        date_of_birth: "1985-08-20",
      },
    },
  ];

  const handleStatusChange = (status: string) => {
    setStatusFilter(status);
  };

  const serviceWSwitchHandle = (component: string) => {
    setActiveComponent(component);
  };

  return (
    <div className="appointment-page-container">
      <div className="appointment-page-wrapper">
        <div className="appointment-service-section">
          <div className="appointment-btn-wrapper">
            <div
              className={`inline-service-card-container ${activeComponent === "appointment" ? "active" : ""}`}
              onClick={() => serviceWSwitchHandle("appointment")}
            >
              <div className="template-wrapper">
                <div className="row-1">
                  <div className="icon-wrapper">
                    <Appointment />
                  </div>
                  <div className="text-wrapper">
                    <p>Appointment</p>
                  </div>
                  <div className="arrow-wrapper">
                    <RightArrow />
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`inline-service-card-container ${activeComponent === "request" ? "active" : ""}`}
              onClick={() => serviceWSwitchHandle("request")}
            >
              <div className="template-wrapper">
                <div className="row-1">
                  <div className="icon-wrapper">
                    <AppointmentRequest />
                  </div>
                  <div className="text-wrapper">
                    <p>Appointment Request</p>
                  </div>
                  <div className="arrow-wrapper">
                    <RightArrow />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {activeComponent === "appointment" && (
            <>
              <div className="appointment-filters">
                <button
                  className={`filter-button ${statusFilter === "completed" ? "active" : ""}`}
                  onClick={() => handleStatusChange("completed")}
                >
                  Completed
                </button>
                <button
                  className={`filter-button ${statusFilter === "confirmed" ? "active" : ""}`}
                  onClick={() => handleStatusChange("confirmed")}
                >
                  Confirmed
                </button>
                <button
                  className={`filter-button ${statusFilter === "cancelled_by_doctor" ? "active" : ""}`}
                  onClick={() => handleStatusChange("cancelled_by_doctor")}
                >
                  Cancelled
                </button>
              </div>

              {dummyAppointments
                .filter((appointment) => appointment.status === statusFilter)
                .map((appointment) => (
                  <AppointmentListCard
                    key={appointment.id}
                    appointment_id={appointment.appointment_id}
                    consultation="Doctor Consultation"
                    location={appointment.patient_details.country || "Unknown"}
                    doctorName={`${appointment.patient_details.first_name} ${appointment.patient_details.last_name}`}
                    specialization="General Practitioner"
                    startTime={appointment.time_slot_details.start_time}
                    fromTime={appointment.time_slot_details.from_date}
                    toTime={appointment.time_slot_details.end_time}
                    profilePicture={appointment.profile_picture_url}
                    onViewDetails={() => window.open(appointment.meeting_link, "_blank")}
                  />
                ))}
            </>
          )}

          {activeComponent === "request" && <AppointmentRequests />}
        </div>
      </div>
    </div>
  );
};
