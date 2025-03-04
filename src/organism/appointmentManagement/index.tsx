import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Modal, notification } from "antd";
import { 
  useApproveAppointmentMutation, 
  useGetAppointmentRequestQuery, 
  useRejectAppointmentMutation 
} from "../../redux/services";
import { CancelButton, Tick, TotalAppointment } from "../../utils/common/svgIcons";
import './appointmentManagement.scss';
import { ModelOverlay, TextBox } from "../../atom";

export const AppointmentManagement = () => {
  const {
    data: getAppoitmentReqData = [], // Default to empty array to prevent errors
    isLoading,
    isError,
    refetch, // To refresh the data after any action
  } = useGetAppointmentRequestQuery({});

  const [rejectAppointment] = useRejectAppointmentMutation();
  const [approveAppointment] = useApproveAppointmentMutation();

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedAppointmentId, setSelectedAppointmentId] = useState<string | null>(null);
  const [rejectSelectedId, setRejectSelectedId] = useState<string | null>(null);
  const [isOverlayOpen, setIsOverlayOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState<string>("");

  const cancelAppointment = async (appointmentId: string) => {
    try {
      await rejectAppointment({ id: appointmentId });
      notification.success({
        message: "Success",
        description: "Appointment successfully rejected!",
      });
      refetch(); // Fetch the updated list
    } catch (error) {
      notification.error({
        message: "Error",
        description: "Failed to reject the appointment.",
      });
    }
  };

  const handleApprove = async () => {
    if (!selectedAppointmentId) return;
    try {
      await approveAppointment({ id: selectedAppointmentId });
      notification.success({
        message: "Success",
        description: "Appointment successfully approved!",
      });
      refetch(); // Fetch the updated list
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

  const handleReject = async () => {
    try {
      await rejectAppointment({ id: selectedAppointmentId ,rejectReason:rejectReason});
      notification.success({
        message: "Success",
        description: "Appointment successfully rejected!",
      });
      refetch();
    } catch (error) {
      notification.error({
        message: "Error",
        description: "Failed to reject the appointment.",
      });
    } finally {
      setRejectSelectedId(null);
    }
  };


    const handleInputChange = (value: string, name: string) => {
        if (name === "rejectReason") setRejectReason(value);
      };

    const closeOverlayModel = () => {
        setIsOverlayOpen(false);
        setRejectSelectedId("");
        setRejectReason("");
      };

      const handleOpenOverlayModel = (appId: string,overlay:boolean) => {
        setSelectedAppointmentId(appId);
        setIsOverlayOpen(overlay);
      };


  return (
    <div className="app-mng-container">
      <div className="app-mng-wrapper">

      {isOverlayOpen && (
        <ModelOverlay closeOverlay={closeOverlayModel}>
          <div className="overlay-content">
            <h3>Reason for Rejection</h3>
            <TextBox
              name="rejectReason"
              value={rejectReason}
              onchange={(value) => handleInputChange(value, "rejectReason")}
            />
            <button className="submit-reject-btn" onClick={handleReject}>
              Submit
            </button>
          </div>
        </ModelOverlay>
      )}
        <div className="header-section">
          <h2>Appointments List</h2>
          <Link to="/create-appointment" className="create-app-btn">
            + Create Appointment
          </Link>
        </div>

        <div className="app-mng-table">
          <div className="table-section">
            {isLoading && <p>Loading...</p>}
            {isError && <p>Error loading appointment data.</p>}
            {getAppoitmentReqData.length > 0 ? (
              <table>
                <thead>
                  <tr>
                    <th>Patient Name</th>
                    <th>Doctor Name</th>
                    <th>Symptoms</th>
                    <th>Time</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {getAppoitmentReqData.map((user: any) => (
                    <tr key={user.id}>
                      <td>
                        <div className="doctor-info">
                          <img src={user?.patient_profile_url} alt="Patient"></img>
                          {user?.patient_name}
                        </div>
                      </td>
                      <td>{user?.doctor_name}</td>
                      <td>{user?.symptoms}</td>
                      <td>{user?.time_slot_end_time}</td>
                      <td>{user?.date}</td>
                      <td>
                        <span
                          className={`status-styling ${user.status.toLowerCase()}`}
                        >
                          {user.status}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="action-btn"
                            onClick={() => console.log("View Details")}
                          >
                            <TotalAppointment />
                          </button>
                          <button
                            className="action-btn"
                            onClick={() =>{
                                handleOpenOverlayModel(user?.appointment_ref,true)
                            }
                              }
                          >
                            <CancelButton />
                          </button>
                          <button
                            className="action-btn"
                            onClick={() => {
                              setSelectedAppointmentId(user?.appointment_ref);
                              setIsModalVisible(true);
                            }}
                          >
                            <Tick />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>No appointments available.</p>
            )}
          </div>
        </div>
      </div>

      {/* Approve Appointment Modal */}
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
