import react, { useState } from "react";
import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import Prodacts from "./pages/Prodacts";
import Abuat from "./pages/Abuat";
import Contact from "./pages/Contact";
import Error from "./pages/Error";
// import NavBar from "./layout/NavBar";
import Fouter from "./pages/Footer";
import AddToCard from "./Components/AddToCard";
import ProdactDetails from "./Components/ProdactDetails";
import SingeIn from "./Components/User/SingeIn";
import Registration from "./Components/User/Registration";
import UserProfile from "./Components/User/UserProfile";
import ProtecTetRouter from "./router/ProtecTetRouter";
import Layout from "./layout/Layout";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout onSearch={setSearchTerm} />,

      children: [
        {
          index: true,
          element: <Prodacts searchTerm={searchTerm} />,
        },
        {
          path: "/prodactDetails",
          element: <ProdactDetails />,
        },
        {
          path: "/sing-in",
          element: <SingeIn />,
        },
        {
          path: "/registing",
          element: <Registration />,
        },
        {
          path: "/card",
          element: <AddToCard />,
        },
        {
          path: "/",
          element: <Fouter />,
        },
        {
          path: "*",
          element: <Error />,
        },

        {
          path: "/abut",
          element: <Abuat />,
        },
        {
          path: "/contact",
          element: <Contact />,
        },
        {
          path: "/dashboart/user",
          element: <ProtecTetRouter />,
          children: [
            {
              path: "profile",
              element: <UserProfile />,
            },
          ],
        },
      ],
    },
  ]);

  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
