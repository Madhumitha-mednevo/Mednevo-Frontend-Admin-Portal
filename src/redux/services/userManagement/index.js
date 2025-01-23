import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query";
import { config } from "../../../config";

export const UserManagementAPI = createApi({
  reducerPath: "usermanagementAPI",
  baseQuery: fetchBaseQuery({ baseUrl: config?.baseUrl.BaseUrl }),
  tagTypes: ["userData"],
  endpoints: (builder) => ({
    userList: builder.query({
      query: (payload) => ({
        url: `admin_panel/view-users/?type=${payload}`,
        method: "GET",
      }),
    }),
  }),
});

// Export the hook for the `userList` query
export const { useUserListQuery } = UserManagementAPI;
