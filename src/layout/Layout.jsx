import React from "react";
// import NavBar from "./NavBar";
import NavBar from "./NavBar";
import { Outlet } from "react-router";
import Footer from "../pages/Footer";

const Layout = ({ onSearch }) => {
  return (
    <div className='layout-wrapper'>
      <NavBar onSearch={onSearch} />
      <Outlet />
      <Footer />
    </div>
  );
};

export default Layout;
