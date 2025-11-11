import { NavLink } from "react-router";
const Navlist = (
  <>
    <li>
      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive
            ? "hover:text-blue-300 font-bold text-blue-200"
            : "hover:text-blue-300  "
        }
      >
        Home
      </NavLink>
    </li>
    <li>
      <NavLink
        to="/dashboard/shop"
        className={({ isActive }) =>
          isActive
            ? "hover:text-blue-300 font-bold text-blue-200"
            : "hover:text-blue-300  "
        }
      >
        Shop
      </NavLink>
    </li>
    <li>
      <NavLink
        to="/dashboard/news"
        className={({ isActive }) =>
          isActive
            ? "hover:text-blue-300 font-bold text-blue-200"
            : "hover:text-blue-300  "
        }
      >
        News
      </NavLink>
    </li>
    <li>
      <NavLink
        to="/contact"
        className={({ isActive }) =>
          isActive
            ? "hover:text-blue-300 font-bold text-blue-200"
            : "hover:text-blue-300  "
        }
      >
        Contact
      </NavLink>
    </li>
    <li>
      <NavLink
        to="/login"
        className={({ isActive }) =>
          isActive
            ? "hover:text-blue-300 font-bold text-blue-200 btn"
            : "hover:text-blue-300   btn btn-primary"
        }
      >
        login
      </NavLink>
    </li>
  </>
);
const Sidebar = () => {
  return (
    <div className="flex flex-col text-white">
      <NavLink to="/" className="text-2xl font-bold text-center my-4">
        <div className="max-w-36 min-w-12 mx-auto">
          <img src="/BIKE ZONE.png" alt="" className="w-full" />
        </div>
        Bike Zone
      </NavLink>
      <ul className="flex flex-col items-center gap-4">{Navlist}</ul>
    </div>
  );
};

export default Sidebar;
