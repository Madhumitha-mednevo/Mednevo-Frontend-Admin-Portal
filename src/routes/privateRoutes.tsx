import React from "react";
import { AppRoutes } from ".";
import {
  AppointmentManagement,
  BillingPayments,
  BookingOverView,
  ChooseService,
  CreateAppointment,
  DoctorList,
  DoctorListManagement,
  DoctorOverview,
  DoctorRequest,
  DoctorSlotOverview,
  DoctorVerification,
  MedicalRecord,
  OverAllSettings,
  PatientList,
  PatientOverview,
  PatientRecordsOverview,
  RefundManagement,
  RefundRequest,
  ServiceSelection,
  Settings,
  SubscriptionManagement,
  Transaction,
  UserManagement,
  UserSelection,
} from "../organism";
import { DashBoard } from "../organism/home";

export const PrivatePages = [
  {
    path: AppRoutes.dashboard,
    element: <DashBoard />,
  },
  {
    path: AppRoutes.userManagement,
    element: <UserManagement />,
  },
  {
    path: AppRoutes.doctorManagement,
    element: <DoctorListManagement />,
  },
  {
    path: AppRoutes.patientOverview,
    element: <PatientOverview />,
  },
  {
    path: AppRoutes.appointmentManagement,
    element: <AppointmentManagement />,
  },
  {
    path: AppRoutes.billingPayment,
    element: <BillingPayments/>
  },
  {
    path: AppRoutes.subscriptionManagement,
    element: <SubscriptionManagement/>
  },
  {
    path: AppRoutes.medicalRecord,
    element: <MedicalRecord/>
  },
  {
    path: AppRoutes.patientRecordOverview,
    element: <PatientRecordsOverview/>
  },
  {
    path:AppRoutes.settings,
    element: <Settings/>
  },
  {
    path: AppRoutes.refundManagement,
    element: <RefundManagement/>
  },
  {
    path:AppRoutes.transation,
    element: <Transaction/>
  },
  {
    path: AppRoutes.refundRequest,
    element: <RefundRequest/>
  },
  {
    path: AppRoutes.doctorOverview,
    element: <DoctorOverview/>
  },
  {
    path: AppRoutes.createAppointment,
    element: <CreateAppointment/>
  },
  {
    path: AppRoutes.serviceSelection,
    element: <ServiceSelection/>
  },
  {
    path: AppRoutes.doctorVerification,
    element: <DoctorVerification/>
  },
  {
    path: AppRoutes.doctorRequest,
    element: <DoctorRequest/>
  },
  {
    path: AppRoutes.OverAllSetting,
    element: <OverAllSettings/>
  },
  {
    path: AppRoutes.patientList,
    element: <PatientList/>
  },
  {
    path: AppRoutes.chooseService,
    element: <ChooseService/>
  },
  {
    path: AppRoutes.doctorList,
    element: <DoctorList/>
  },
  {
    path: AppRoutes.doctorSlotOverview,
    element: <DoctorSlotOverview/>
  },
  {
    path: AppRoutes.bookingOverview,
    element: <BookingOverView/>
  }
];
