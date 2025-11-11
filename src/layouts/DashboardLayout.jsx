import { Outlet } from "react-router";
import SideBar from "../components/Sidebar.jsx";
import Footer from "../components/Footer.jsx";
const DashboardLayout = () => {
  return (
    <>
      <div className="flex gap-12">
        <div className=" min-w-2/12 bg-black text-white">
          <SideBar />
        </div>
        <div className="min-w-8/12 min-h-screen">
          <Outlet />
        </div>
      </div>
      <Footer/>
    </>
  );
};

export default DashboardLayout;
