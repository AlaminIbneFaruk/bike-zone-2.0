import { Outlet } from "react-router";
import Footer from "../components/Footer.jsx";
import Navbar from "../components/Navbar.jsx";

const HomeLayout = () => {
  return (
    <div className="">
      <div className="relative overflow-hidden">
        <video
          className="absolute top-0 left-0 w-full h-[100vh] object-cover z-0"
          src="bike.mp4" // Replace with your bike video URL
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-black via-black/60 to-transparent bg-opacity-40 z-10"></div>
        <div className="relative text-white z-20">
          <Navbar />
          <Outlet />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default HomeLayout;
