import React from "react";
import { Outlet } from "react-router";

const ProtecTetRouter = () => {
  const login = true;
  return login ? <Outlet /> : <SingeIn />;
};

export default ProtecTetRouter;
