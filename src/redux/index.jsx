import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { AuthAPI} from "./services";
import React, { Children } from "react";
import { authReducer } from "./slices";

const ReduxStore = configureStore({
    reducer:{
        [AuthAPI.reducerPath] : AuthAPI.reducer,
        auth:authReducer
    },

    middleware: (getDefaultMiddleware) => 
        getDefaultMiddleware().concat(
            AuthAPI.middleware,

        )
})

export const AppRedux = ({children}) => {
    return <Provider store={ReduxStore}>
        {children}
    </Provider>
}