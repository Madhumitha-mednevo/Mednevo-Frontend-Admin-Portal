import React from "react";
import "./header.scss";
import { Link } from "react-router-dom";
import { Search, Notification, Logout } from "../../utils/common/svgIcons";

export const Header = () => {
  return (
    <div className="header-container dskt-view">
      {/* Profile Overlay */}
      {/* <DynamicOverlay
        isOpen={isProfileOverlayOpen}
        closeOverlay={handleCloseProfileOverlay}
      >
        <ProfileOverlay profileData={userData}/>
      </DynamicOverlay> */}

      {/* Notification Overlay */}
      {/* <DynamicOverlay
        isOpen={isNotificationOverlayOpen}
        closeOverlay={handleCloseNotificationOverlay}
      >
        <NotificationOverlay />
      </DynamicOverlay> */}

      {/* Logout Confirmation Modal */}
      {/* <Modal
        title="Confirm Logout"
        visible={isLogoutModalVisible}
        onOk={handleConfirmLogout}
        onCancel={handleCancelLogout}
        okText="Logout"
        cancelText="Cancel"
      >
        <p>Are you sure you want to log out?</p>
      </Modal> */}

      <div className="header-container-wrapper">
        <div className="column-1">
          <div className="name-details">
            <h2>Welcome, {`sabarinathan`}</h2>
            <p>Super Admin</p>
          </div>
          <div className="calendar-details">
            <p>
              {new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
            <p>
              {new Date().toLocaleDateString("en-GB", {
                weekday: "long",
                day: "numeric",
                month: "short",
              })}
            </p>
          </div>
        </div>

        <div className="header-col-2-wrapper">
          <div className="column-3">
            <div className="input-wrp">
              <input type="text" placeholder="Search..." />
              <span className="search-icon">
                <Search />
              </span>
            </div>

            <div className="imp-btn-wrapper">
              <div
                className="notification-icon-wrp"
                // onClick={handleOpenNotificationOverlay}
              >
                <Notification />
              </div>
              <div
                className="profile-avatar-wrp"
                // onClick={handleOpenProfileOverlay}
              >
                <img
                  src={
                    // userData?.profile_picture_url ||
                    "https://img.freepik.com/free-vector/businessman-character-avatar-isolated_24877-60111.jpg?semt=ais_hybrid"
                  }
                  alt="profile pic"
                />
              </div>
              <div className="logout-icon-wrp" 
            //   onClick={handleOpenLogoutModal}
              >
                <Logout />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
