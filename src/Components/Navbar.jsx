import { useContext, useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "./Providers/AuthProvider";
import { MdOutlineDarkMode } from "react-icons/md";

const Navbar = () => {
    const [showTooltip, setShowTooltip] = useState(false);
    const { user, logOut } = useContext(AuthContext);

    const [theme, setTheme] = useState(() => {
        const savedTheme = localStorage.getItem("theme");
        return savedTheme ? savedTheme : "light";
    });

    useEffect(() => {
        document.documentElement.classList.toggle("dark", theme === "dark");
        localStorage.setItem("theme", theme);
    }, [theme]);

    const handleThemeToggle = () => {
        setTheme(theme === "dark" ? "light" : "dark");
    };

    const handleLogOut = () => {
        logOut()
            .then(() => console.log('Log out successful'))
            .catch(error => console.log(error));
    };

    const navLinkClass = ({ isActive }) =>
        `px-4 py-2 rounded-md transition-colors duration-200 ${
            isActive
                ? "bg-blue-500 text-white"
                : "hover:bg-blue-100 dark:hover:bg-blue-800 hover:text-blue-600"
        }`;

    const navLinks = (
        <>
            <li><NavLink to="/" className={navLinkClass}>Home</NavLink></li>
            <li><NavLink to="/all" className={navLinkClass}>All Tourist Spots</NavLink></li>
            {user && (
                <>
                    <li><NavLink to="/add" className={navLinkClass}>Add Tourist Spots</NavLink></li>
                    <li><NavLink to="/mylist" className={navLinkClass}>My Spots</NavLink></li>
                </>
            )}
            <li><NavLink to="/about" className={navLinkClass}>About Us</NavLink></li>
        </>
    );

    return (
        <div className="navbar bg-base-100 px-4 shadow-md">
            <div className="navbar-start">
                <div className="dropdown">
                    <button tabIndex={0} className="lg:hidden p-2 focus:outline-none">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                        </svg>
                    </button>
                    <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-10 p-2 shadow-lg bg-base-100 rounded-box w-56 space-y-1">
                        {navLinks}
                    </ul>
                </div>
                <Link to="/" className="text-2xl lg:text-3xl font-bold ml-2 text-blue-600">
                    Explore <span className="hidden lg:inline">World</span>
                </Link>
            </div>

            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 space-x-2">
                    {navLinks}
                </ul>
            </div>

            <div className="navbar-end flex items-center space-x-2">
                {user ? (
                    <>
                        <div
                            className="relative"
                            onMouseEnter={() => setShowTooltip(true)}
                            onMouseLeave={() => setShowTooltip(false)}
                        >
                            <img
                                className="w-10 h-10 rounded-full border-2 border-blue-400"
                                src={user.photoURL}
                                alt={user.displayName}
                            />
                            {showTooltip && (
                                <div className="absolute top-12 left-0 bg-base-200 text-sm p-2 rounded-md shadow-lg whitespace-nowrap">
                                    {user.displayName}
                                </div>
                            )}
                        </div>
                        <button
                            onClick={handleThemeToggle}
                            className="btn btn-ghost text-xl"
                            title="Toggle Dark Mode"
                        >
                            <MdOutlineDarkMode />
                        </button>
                        <button onClick={handleLogOut} className="btn btn-outline btn-sm">
                            Log Out
                        </button>
                    </>
                ) : (
                    <>
                        <button
                            onClick={handleThemeToggle}
                            className="btn btn-ghost text-xl"
                            title="Toggle Dark Mode"
                        >
                            <MdOutlineDarkMode />
                        </button>
                        <Link to="/login" className="btn btn-primary btn-sm">
                            Login
                        </Link>
                        <Link to="/signup" className="btn btn-outline btn-sm">
                            Signup
                        </Link>
                    </>
                )}
            </div>
        </div>
    );
};

export default Navbar;
