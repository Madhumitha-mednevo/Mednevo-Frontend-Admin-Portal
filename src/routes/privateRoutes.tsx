import React from "react";
import { AppRoutes } from ".";
import { UserManagement, UserSelection } from "../organism";
import { DashBoard } from "../organism/home";


export const PrivatePages = [
    {
        path:AppRoutes.dashboard,
        element:<DashBoard/>
    },
    {
        path:AppRoutes.userManagement,
        element:<UserManagement/>
    }
]