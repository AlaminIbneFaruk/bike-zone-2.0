import { createBrowserRouter } from "react-router";

import HomeLayout from "../layouts/HomeLayout.jsx";
import DashboardLayout from "../layouts/DashboardLayout.jsx";
import Login from "../pages/Login.jsx";
import Contact from "../pages/Contact.jsx";
import Newses from "../pages/Newses.jsx";
import Shop from "../pages/Shop.jsx";
import Home from "../pages/Home.jsx";
const router = createBrowserRouter([
  {
    path: "",
    element: <HomeLayout />,
    children: [
      {
        index: true,
        element: <Home />,
        loader: () => {
          const data = fetch("bikes.json");
          return data;
        },
        hydrateFallbackElement:<>Loading
        </>
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "login",
        element: <Login />,
      },
    ],
  },
  {
    path: "dashboard",
    element: <DashboardLayout />,
    children: [
      {
        path: "",
        element: <>Dashbord</>,
      },
      {
        path: "shop",
        element: <Shop />,
        loader: () => {
          const data = fetch("bikes.json");
          return data
        },
      },
      {
        path: "news",
        element: <Newses />,
        loader:()=>fetch('news.json')
      },
    ],
  },
]);
export { router };
