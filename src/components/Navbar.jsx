import { NavLink } from "react-router";
import { GiHamburgerMenu } from "react-icons/gi";

const Navlist = (
  <>
    <li>
      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive
            ? "hover:text-blue-300 hover:text-shadow-accent hover:text-shadow-2xs font-bold "
            : "hover:text-blue-300 hover:text-shadow-accent hover:text-shadow-2xs "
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
            ? "hover:text-blue-300 hover:text-shadow-accent hover:text-shadow-2xs font-bold "
            : "hover:text-blue-300 hover:text-shadow-accent hover:text-shadow-2xs "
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
            ? "hover:text-blue-300 hover:text-shadow-accent hover:text-shadow-2xs font-bold "
            : "hover:text-blue-300 hover:text-shadow-accent hover:text-shadow-2xs "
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
            ? "hover:text-blue-300 hover:text-shadow-accent hover:text-shadow-2xs font-bold "
            : "hover:text-blue-300 hover:text-shadow-accent hover:text-shadow-2xs "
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
            ? "hover:text-blue-300 hover:text-shadow-accent hover:text-shadow-2xs font-bold  btn btn-primary"
            : "hover:text-blue-300 hover:text-shadow-accent hover:text-shadow-2xs btn btn-primary btn-outline"
        }
      >
        Login
      </NavLink>
    </li>
  </>
);
const Navbar = () => {
  return (
    <div className="navbar bg-transparent glass text-white shadow-none container mx-auto rounded-b-lg z-20">
      <div className="navbar-start">
        <a className="btn btn-ghost normal-case text-xl">BikeZone</a>
      </div>
      <div className="navbar-end">
        <div className="dropdown dropdown-right md:hidden">
          <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
            <GiHamburgerMenu className="w-6 h-6" />
          </label>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-10 -mr-10 md:m-0 z-[1] p-2 shadow bg-base-100 rounded-box"
          >
            {Navlist}
          </ul>
        </div>
        <ul className="hidden md:flex gap-5 items-center">{Navlist}</ul>
      </div>
    </div>
  );
};

export default Navbar;
