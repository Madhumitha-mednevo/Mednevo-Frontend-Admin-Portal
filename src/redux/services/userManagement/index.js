import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { config } from "../../../config";
export const UserManagementAPI = createApi({
  reducerPath: "usermanagementAPI",
  baseQuery: fetchBaseQuery({
    baseUrl: config?.baseUrl.BaseUrl,
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("authToken");
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      headers.set("Content-Type", "application/json"); 
      return headers;
    },
    credentials: "include", 
  }),
  tagTypes: ["userData"],
  endpoints: (builder) => ({
    userList: builder.query({
      query: (payload) => `admin_panel/view-users/?type=${payload}`,
      providesTags: ["userData"],
    }),
    patientList: builder.query({
      query: () => `/admin_panel/patients_list/`,
      providesTags: ["userData"],
    }),
    doctorList: builder.query({
      query: () => `admin_panel/doctors-list/?service_type=doctor`,
      providesTags: ["userData"],
    }),

    selectedDoctorOverview: builder.query({
      query: () => `admin_panel/doctor/overview/`,
      providesTags: ["userData"],
    }),
 
    doctorOverview: builder.mutation({
      query: (payload) => ({
        url: `admin_panel/store-selected-doctor/`,
        method: "POST",
        body: { id: payload },
      }),
      invalidatesTags: ["userData"], 
    }),
 
    doctorId: builder.query({
      query: () => ({
        url: `/admin_panel/get-selected-doctor/`,
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",  // ✅ Ensures session is retrieved
      }),
      providesTags: ["userData"],
    }),


    doctorAvaialbilitySlots: builder.query({
      query: (payload) => ({
        url: `admin_panel/doctor/${payload.doctorId}/timeslots/?date=${payload.date}`,
        method: "GET",
      }),
    }),

    selectPatient: builder.mutation({
      query: (payload) => ({
        url: `admin_panel/store-selected-patient/`,
        method: "POST",
        body: { id: payload },
      }),
      invalidatesTags: ["userData"], 
    }),

    getSelectedPatient: builder.query({
      query: () => `admin_panel/get-selected-patient/`,
      providesTags: ["userData"],
    }),


    doctorVerification:builder.query({
      query: () => `admin_panel/doctor-verifications/pending/`,
      providesTags: ["userData"],
    }),
  }),
});
// Export the hooks
export const { 
  useUserListQuery, 
  usePatientListQuery, 
  useDoctorListQuery, 
  useDoctorOverviewMutation, 
  useDoctorIdQuery,
  useSelectedDoctorOverviewQuery,
  useDoctorAvaialbilitySlotsQuery,
  useSelectPatientMutation,
  useGetSelectedPatientQuery,
  useDoctorVerificationQuery
} = UserManagementAPI;