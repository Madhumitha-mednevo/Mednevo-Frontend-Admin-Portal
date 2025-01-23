import React from "react";
import { Login, UserManagement, UserSelection } from "./organism";
import { Outlet, Route, Routes } from "react-router-dom";
import { PublicPage } from "./routes/publicRoutes";
import { AppRoutes } from "./routes";
import { AppRedux } from "./redux";
import { PrivatePages } from "./routes/privateRoutes";
import { AppNavBars } from "./App.navbars";
import { RequireAuth } from "./auth";

function App() {
  return (
    <AppRedux>
      <div className="App">
        <Routes>
          <Route
            element={
              <PublicPage>
                <Outlet />
              </PublicPage>
            }
          >
            <Route path={AppRoutes.userSelection} element={<UserSelection />} />
            <Route path={AppRoutes.login} element={<Login />} />
            {/* <Route path={AppRoutes.dashboard} element={<UserManagement />} /> */}
          </Route>

          <Route element={<AppNavBars><Outlet /></AppNavBars>}>
          {PrivatePages.map((route) => (
            <Route
              key={route.path}
              path={route.path}
              element={<RequireAuth>{route.element}</RequireAuth>}
            />
          ))}
        </Route>
        </Routes>
      </div>
    </AppRedux>
  );
}

export default App;
