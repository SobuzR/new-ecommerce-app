import React from "react";
// import NavBar from "./NavBar";
import { Outlet } from "react-router";
import Footer from "../pages/Footer";
import NavBar_1 from "./NavBar_1";

const Layout = ({ onSearch }) => {
  return (
    <div className='layout-wrapper'>
      <NavBar_1 onSearch={onSearch} />
      <Outlet />
      <Footer />
    </div>
  );
};

export default Layout;
