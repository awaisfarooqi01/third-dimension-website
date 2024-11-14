import { Link, useLocation, useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { UserContext } from "../context/UserContextProvider";
import { firebaseSignoutUser } from "../firebaseServices/firebaseSignout";
import { removeItemFromLocalStore } from "../utils/localStore";
import logo from "../assets/images/the-3rd-dimension-logo.png";

const CombinedNavbar = () => {
  const { dispatchUser } = useContext(UserContext);
  const location = useLocation();
  const { userState } = useContext(UserContext);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (userState.user && userState.user.email) {
      setIsLoggedIn(true);
    } else {
      setIsLoggedIn(false);
    }
  }, [userState.user, userState.user?.email]);

  const navigate = useNavigate();

  const guestLinks = [
    { href: "", label: "Home" },
    { href: "services", label: "Services" },
    { href: "projects", label: "Projects" },
    { href: "clients", label: "Clients" },
    { href: "team", label: "Our Team" },
    { href: "contact", label: "Contact Us" },
  ];

  const adminLinks = [
    { href: "manage-team", label: "Manage Team" },
    { href: "manage-clients", label: "Manage Clients" },
    { href: "manage-projects", label: "Manage Projects" },
  ];

  const links = isLoggedIn ? adminLinks : guestLinks;

  const handleLogout = async () => {
    try {
      await firebaseSignoutUser();
      removeItemFromLocalStore("user");
      dispatchUser({ type: "LOGOUT" });
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <div className="navbar bg-[#0a0a0a] bg-opacity-90 backdrop-blur-sm fixed top-0 left-0 right-0 z-50">
      <div className="navbar-start">
        <div className="dropdown">
          <label
            tabIndex={0}
            className="btn btn-ghost lg:hidden"
            onClick={toggleMenu}
          >
            {menuOpen ? (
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
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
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
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </label>
          {menuOpen && (
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52 border-[1px] border-gray-700"
            >
              {links.map(({ href, label }) => (
                <li key={href} onClick={closeMenu}>
                  <Link
                    to={href}
                    className={`${
                      location.pathname === `/${href}`
                        ? "bg-teal-500 text-black rounded-lg shadow-lg"
                        : "text-teal-500 hover:bg-teal-100 hover:rounded-lg transition duration-300"
                    } font-medium py-2 px-4`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
        <Link
          to="/"
          className="normal-case text-xl flex items-center justify-center"
        >
          <img src={logo} alt="logo" className="object-cover w-52 h-auto" />
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="flex gap-4 menu menu-horizontal px-1">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                to={href}
                className={`${
                  location.pathname === `/${href}`
                    ? "bg-teal-500 text-black rounded-lg shadow-lg"
                    : "text-teal-500 hover:bg-teal-100 hover:rounded-lg transition duration-300"
                } font-medium py-2 px-4`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="navbar-end">
        {isLoggedIn ? (
          <button className="btn" onClick={() => handleLogout()}>
            Logout
          </button>
        ) : (
          <Link to="/login" className="btn">
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default CombinedNavbar;
