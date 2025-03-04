import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { AppointmentManagementApi, AuthAPI, UserManagementAPI} from "./services";
import React, { Children } from "react";
import { authReducer, viewSlice } from "./slices";

const ReduxStore = configureStore({
    reducer:{
        [AuthAPI.reducerPath] : AuthAPI.reducer,
        [UserManagementAPI.reducerPath] : UserManagementAPI.reducer,
        [AppointmentManagementApi.reducerPath] : AppointmentManagementApi.reducer,
        auth:authReducer,
        view: viewSlice,
    },

    middleware: (getDefaultMiddleware) => 
        getDefaultMiddleware().concat(
            AuthAPI.middleware,
            UserManagementAPI.middleware,
            AppointmentManagementApi.middleware
        )
})

export const AppRedux = ({children}) => {
    return <Provider store={ReduxStore}>
        {children}
    </Provider>
}