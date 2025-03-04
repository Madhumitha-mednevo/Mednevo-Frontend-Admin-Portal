import React, { useEffect, useState } from "react";
import { Editpen, Repeat, Star } from "../../utils/common/svgIcons";
import { Button, Input, TextBox } from "../../atom";
import "./bookingOverview.scss";
import { notification } from "antd";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/slices/auth";
import { useNavigate } from "react-router-dom";
import { useDoctorIdQuery, useGetBookingSummerQuery, useGetSelectedPatientQuery, useGetTaxQuery, useSelectedDoctorOverviewQuery } from "../../redux/services";

export const BookingOverView = () => {
  const navigate = useNavigate();

  const {data:getTaxPayment} = useGetTaxQuery({});

  const {data:getBookingSummery} = useGetBookingSummerQuery({});

  const userId = localStorage.getItem("userId");
  const [taxDetails, setTaxDetails] = useState({
    base_amount: "",
    tax_rate_percent: "",
    tax_amount: "",
    total_amount: "",
    used_state: "",
    used_patient_state: true});
  const [formData, setFormData] = useState({
    notes: "",
    symptoms: "",
  });

  const inputChangeHandler = (value: string, name: string) => {
    setFormData({ ...formData, [name]: value });
  };
  const {data: getDoctor} = useSelectedDoctorOverviewQuery({});


  const { data: doctorId } = useDoctorIdQuery({});

  const { data: patient } = useGetSelectedPatientQuery({});
    
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);

    const options: Intl.DateTimeFormatOptions = {
      month: "short",
      day: "2-digit",
    };
    return date.toLocaleDateString("en-US", options).toLowerCase();
  };

  const formattedDate = formatDate(getBookingSummery?.appointment_date);

  const backToEdit = () => {
    navigate(-1);
  };

  return (
    <div className="bookig-verview-conatiner">
      <div className="booking-overview-wrapper">
        <div className="bv-col-1">
          <div className="bv-row-1">
            <p className="title-section">Booking Details</p>
            <div className="doctor-info-wrapper">
              <div className="image-wrapper">
                <img
                  src={`https://api.truvitacare.com${getDoctor?.doctor_profile_url}`}
                  alt=""
                />
              </div>
              <div className="content-wrapper">
                <p>{getDoctor?.doctor_name}</p>
                <p>
                  {getDoctor?.specialty},{" "}
                  {getDoctor?.doctor_experience}Years Experince
                </p>
                <p>
                  <Star />
                  <span>Reviews</span>
                </p>
              </div>
            </div>

            <div className="appointment-data-wrapper">
              <div className="date-section">
                <p>{formattedDate.split(" ")[0]}</p>
                <p>{formattedDate.split(" ")[1]}</p>
              </div>
              <div className="app-timing-info">
                <p>
                  {getBookingSummery?.start_time} - {getBookingSummery?.end_time}
                </p>
                <p>{getDoctor?.specialty}, Doctor Consultation</p>
              </div>
            </div>

            <div className="edit-app-btn-wrapper">
              <button onClick={backToEdit}>
                <Editpen />
                Edit Booking Status
              </button>
            </div>
          </div>
          <div className="bv-row-2">
            <p className="sub-section-title">Who needs help?</p>
            <div className="edit-member-wrapper">
              <div className="memeber-info">
                <div className="col-1">
                  <img src="" />
                  <p>memeber name</p>
                </div>

                <div className="col-2">
                  <div className="icon-wrapper">
                    <Repeat />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bv-col-2">
          <div className="bv-row-1">
            <div className="paymnet-info">
              <p className="section-title">Payment Information</p>
              <ul>
                <li>
                  <p>Doctor Fees</p>
                  <p>${getBookingSummery?.base_fee}</p>
                </li>
                <li>
                  <p>Online Charges</p>
                  <p>$0.25</p>
                </li>
                <li>
                  <p>Tax</p>
                  <p>${getTaxPayment?.patient_tax_amount}</p>
                </li>
              </ul>
              <div className="grand-total-section">
                <p>Total Amount Payable</p>
                <p>${getTaxPayment?.patient_total_amount}</p>
              </div>
            </div>
            <div className="form-wrapper">
              <div className="booking-conformation-form">
                <div className="global-input-wrapper">
                  <Input
                    type="text"
                    placeholder="Symptoms"
                    onChange={inputChangeHandler}
                    name="symptoms"
                    label="Symptoms"
                    value={formData.symptoms}
                    required
                  />
                </div>

                <div className="global-input-wrapper">
                  <label>Reason for Appointment</label>
                  <TextBox
                    placeholder="Enter Reason"
                    onchange={inputChangeHandler}
                    name="notes"
                    // value={""}
                    value={formData.notes}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="bv-row-2">
            <div className="boot-btn-wrapper">
              <Button
                buttonText="Book Slot"
                externalClassName="book-appointment"
                // onClick={bookAppointmentWithSymptoms}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  
  );
};
