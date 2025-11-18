import React, { use } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../../Provider/AuthProvider";
import toast, { Toaster } from "react-hot-toast";

const NavBar = () => {
  const { user, logOut } = use(AuthContext);
  const handleLogout = () => {
    logOut()
      .then(() => {
        toast.success("Logout Successful");
      })
      .catch((error) => {
        toast.error(error);
      });
  };

  const home = "/";
  const services = "/services";
  const login = "/auth/login";
  const myprofile = "/myprofile";

  return (
    <div>
      <div className="navbar bg-primary text-base-100 shadow-sm px-20">
        <div className="navbar-start">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost text-base-100 lg:hidden"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <Link
                  className="text-md text-muted font-semibold hover:text-accent"
                  to={home}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  className="text-md text-muted font-semibold hover:text-accent"
                  to={services}
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  className="text-md text-muted font-semibold hover:text-accent"
                  to={services}
                >
                  My Profile
                </Link>
              </li>
            </ul>
          </div>
          <NavLink to="/">
            <img
              className="w-16"
              src="/src/assets/logo.png"
              alt="WarmPaws Logo"
            />
          </NavLink>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li>
              <NavLink
                className="text-base-100 hover:text-accent text-xl font-bold"
                to={home}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                className="text-base-100 hover:text-accent text-xl font-bold"
                to={services}
              >
                Services
              </NavLink>
            </li>
            <li>
              <NavLink
                className="text-base-100 hover:text-accent text-xl font-bold"
                to={myprofile}
              >
                My Profile
              </NavLink>
            </li>
          </ul>
        </div>

        <div className="navbar-end">
          <div>
            {user ? (
              <div className="flex">
                <div className="dropdown dropdown-end hover:cursor-pointer">
                  <div tabIndex={0} role="button">
                    <div className="join h-10 items-center max-w-[180px] overflow-hidden rounded-full border border-[#FAD4C0] bg-[#FFF8F6] shadow-sm transition-all hover:shadow-md">
                      <img
                        className="join-item h-8 w-8 md:h-10 md:w-10 rounded-full object-cover border border-[#FAD4C0]"
                        src={user.photoURL}
                        alt="user avatar"
                      />
                      <p className="px-2 text-sm md:text-base font-semibold text-[#4C3A32] truncate">
                        {user.displayName}
                      </p>
                    </div>
                  </div>

                  <ul
                    tabIndex={-1}
                    className="dropdown-content menu bg-[#FFF8F6] rounded-xl z-100 w-52 p-2 shadow-lg border border-[#FEE9E1]"
                  >
                    <li>
                      <Link
                        to="/myprofile"
                        className="text-[#4C3A32] hover:bg-[#FAD4C0] hover:text-[#4C3A32] font-semibold rounded-lg transition-all"
                      >
                        My Profile
                      </Link>
                    </li>
                    <li>
                      <button
                        onClick={handleLogout}
                        className="bg-[#FAD4C0] hover:bg-[#FEE9E1] text-[#4C3A32] font-bold border-none rounded-lg transition-all"
                      >
                        Logout
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            ) : (
              <Link
                to={login}
                className="btn bg-base-200 hover:bg-accent text-muted font-bold border-none"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
      <Toaster />
    </div>
  );
};

export default NavBar;
