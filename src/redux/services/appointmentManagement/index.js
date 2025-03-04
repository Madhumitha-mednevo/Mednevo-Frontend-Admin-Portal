import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { config } from "../../../config";

export const AppointmentManagementApi = createApi({
  reducerPath: "appointmentManagementApi",
  baseQuery: fetchBaseQuery({
    baseUrl: config.baseUrl.BaseUrl,
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("authToken");
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      headers.set("Content-Type", "application/json");
      return headers;
    },
  }),
  tagTypes: ["AppointmentManagement"],
  endpoints: (builder) => ({
    getAppointmentRequest: builder.query({
      query: () => ({
        url: "admin_panel/appointment-view-by-admin-api/",
        method: "GET",
        headers: {
            "Content-Type": "application/json",
          },
      }),
      providesTags: ["AppointmentManagement"],
    }),



    approveAppointment: builder.mutation({
      query: (payload) => ({
        url: `admin_panel/admin/appointments/${payload.id}/`,
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["AppointmentManagement"],
    }),

    updateAppointment: builder.mutation({
      query: (payload) => ({
        url: `admin_panel/appointment/${payload.id}/`,
        method: "PUT",
        body: payload,
      }),
      invalidatesTags: ["AppointmentManagement"],
    }),

    rejectAppointment: builder.mutation({
      query: (payload) => ({
        url: `admin_panel/admin/appointments-reject/${payload.id}/`,
        method: "POST",
        body:{rejection_reason:payload.rejectReason}
      }),
      invalidatesTags: ["AppointmentManagement"],
    }),

    reserveSlotId: builder.mutation({
      query: (payload) => ({
        url: `admin_panel/reserve-slot/`,
        method: "POST",
        credentials: "include",
        body:payload
      }),
      invalidatesTags: ["AppointmentManagement"],
    }),

    getTax: builder.query({
      query: () => ({
        url: "admin_panel/admin/tax-calculation/",
        method: "GET",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
          },
      }),
      providesTags: ["AppointmentManagement"],
    }),

    getBookingSummer: builder.query({
      query: () => ({
        url: "admin_panel/final-booking-summary-view/",
        method: "GET",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
          },
      }),
      providesTags: ["AppointmentManagement"],
    }),
  }),
});

export const {
  useGetAppointmentRequestQuery,
  useApproveAppointmentMutation,
  useUpdateAppointmentMutation,
  useRejectAppointmentMutation,
  useReserveSlotIdMutation,
  useGetTaxQuery,
  useGetBookingSummerQuery
} = AppointmentManagementApi;
