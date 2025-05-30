import React from "react";
import "./UserProfile.css"; // Import the CSS file
import { useLocation, useNavigate } from "react-router";

function UserProfile() {
  const location = useLocation();
  const { formInput } = location.state || {};
  // In a real application, this data would come from your user authentication system or state
  const user = {
    name: formInput?.fastName || "Unknown",
    email: formInput?.email || "Not provided",
    memberSince: new Date(),
  };
  if (!formInput) {
    return (
      <h2 className='no_usar'>
        No user data available. Please log in or try again.
      </h2>
    );
  }
  const navigate = useNavigate();

  if (!formInput) {
    navigate("/sign-in");
    return null;
  }

  return (
    <>
      {user ? (
        <div className='user-profile-container'>
          <header className='user-profile-header'>
            <h1>Your Profile</h1>
          </header>
          <main className='user-profile-content'>
            <section className='profile-info'>
              <h2>Personal Information</h2>
              <div className='info-item'>
                <strong>Name:</strong> {user.name}
              </div>
              <div className='info-item'>
                <strong>Email:</strong> {user.email}
              </div>
              <div className='info-item'>
                <strong>Member Since:</strong>{" "}
                {new Date(user.memberSince).toLocaleDateString()}
              </div>
              {/* Add more user information here */}
            </section>

            <section className='account-settings'>
              <h2>Account Settings</h2>
              <ul>
                <li>
                  <a href='/edit-profile'>Edit Profile</a>
                </li>
                <li>
                  <a href='/change-password'>Change Password</a>
                </li>
                {/* Add other account-related links */}
              </ul>
            </section>
          </main>
          <footer className='user-profile-footer'>
            <p>
              &copy; {new Date().getFullYear()} Your Company Name. All rights
              reserved.
            </p>
          </footer>
        </div>
      ) : (
        <h2>No User</h2>
      )}
    </>
  );
}

export default UserProfile;
