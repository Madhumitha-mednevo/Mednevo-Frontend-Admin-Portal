import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { config } from "../../../config";
import { Login } from "../../../organism";
import { setAuth } from "../../slices/auth";
// import { setAuth } from '../../slices/auth';
// import { LocalStorageKeys } from '../../../utils/common/constant';

export const AuthAPI = createApi({
  reducerPath: "authAPI",
  baseQuery: fetchBaseQuery({ baseUrl: config.baseUrl.BaseUrl }),
  tagTypes: ["Auth"],
  endpoints: (builder) => ({
    login: builder.mutation({
        query: (payload) => ({
            url: "admin_panel/auth/login/",
            method: "POST",
            body: { email: payload.email, password: payload.password },
          }),
          async onQueryStarted(arg, { dispatch, queryFulfilled }) {
            try {
                const { data } = await queryFulfilled;
                const { access, refresh, roles, user_id } = data ?? {};
                if (access) {
                    localStorage.setItem('authToken', access);
                    localStorage.setItem('refreshToken', refresh);
                    localStorage.setItem('roles', JSON.stringify(roles));
                    localStorage.setItem('userId', user_id);
        
                    dispatch(setAuth({ user: { roles, user_id } }));
                }
            } catch (error) {
                console.error("Error at login auth API:", error);
            }
        }
        
    })
   
  }),
});


export const {useLoginMutation} = AuthAPI
