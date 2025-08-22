import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext, type AuthContextType } from "../App";

function Navbar(){
    const { isAuth, setAuthState} = useContext<AuthContextType>(AuthContext);
 
    const LogoutHandler = () => {
        localStorage.removeItem("accessToken");
        window.location.reload();

        setAuthState((prev) => ({
            ...prev,
            isAuth: false,
        }));
        alert("User LoggedOut successfully!");
    };
    
  return (
    <header className="shadow sticky z-50 top-0">
      <nav className="bg-white border-gray-200 px-6 lg:px-4 py-2.5">
        <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">

          {/* Logo */}
          <NavLink to="/" className="flex items-center p-3 text-3xl font-extrabold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
            QuizMaster
          </NavLink>

          {/* Center Nav Links */}
          <div
            className="hidden justify-between items-center w-full lg:flex lg:w-auto"
            id="mobile-menu"
          >
            <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
              <li>
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `block py-2 pr-4 pl-3 duration-200 border-b border-gray-100 lg:border-0 hover:text-orange-700 lg:p-0 ${
                      isActive ? "text-orange-700 font-semibold" : "text-gray-700"
                    }`
                  }
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/about"
                  className={({ isActive }) =>
                    `block py-2 pr-4 pl-3 duration-200 border-b border-gray-100 lg:border-0 hover:text-orange-700 lg:p-0 ${
                      isActive ? "text-orange-700 font-semibold" : "text-gray-700"
                    }`
                  }
                >
                  About Us
                </NavLink>
              </li>

              {/* Show only if logged in */}
              {isAuth && (
                <>
                  <li>
                    <NavLink
                      to="/profile"
                      className={({ isActive }) =>
                        `block py-2 pr-4 pl-3 duration-200 border-b border-gray-100 lg:border-0 hover:text-orange-700 lg:p-0 ${
                          isActive ? "text-orange-700 font-semibold" : "text-gray-700"
                        }`
                      }
                    >
                      Profile
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/questionset/list"
                      className={({ isActive }) =>
                        `block py-2 pr-4 pl-3 duration-200 border-b border-gray-100 lg:border-0 hover:text-orange-700 lg:p-0 ${
                          isActive ? "text-orange-700 font-semibold" : "text-gray-700"
                        }`
                      }
                    >
                      QuestionSet
                    </NavLink>
                  </li>
                </>
              )}
            </ul>
          </div>

          {/* Right side Auth Buttons */}
          <div className="flex items-center lg:space-x-4">
            {isAuth ? (
              <button
                onClick={LogoutHandler}
                className="text-white bg-red-600 hover:bg-red-700 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-4 py-2 focus:outline-none"
              >
                Logout
              </button>
            ) : (
              <>
                <NavLink
                  to="/register"
                  className={({ isActive }) =>
                    `block py-2 px-3 duration-200 hover:text-orange-700 ${
                      isActive ? "text-orange-700 font-semibold" : "text-gray-700"
                    }`
                  }
                >
                  Register
                </NavLink>

                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    `px-5 py-2 rounded-lg font-medium transition-all duration-200 border 
                    ${isActive 
                        ? "bg-indigo-500 text-white border-indigo-500 shadow-md" 
                        : "text-indigo-500 border-indigo-500 hover:bg-indigo-500 hover:text-white"}`
                  }
                >
                  Login
                </NavLink>


              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
export default Navbar;