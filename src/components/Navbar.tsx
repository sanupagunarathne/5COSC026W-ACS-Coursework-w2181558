import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuthStore } from "../stores/authStore";
import { useNotificationStore } from "../stores/notificationStore";

function Navbar() {
    const navigate = useNavigate();

    const token = useAuthStore((state) => state.token);
    const logout = useAuthStore((state) => state.logout);
    const showNotification = useNotificationStore(
        (state) => state.showNotification
    );

    function handleLogout() {
        logout();

        showNotification(
            "Logged out successfully."
        );

        navigate("/login", { replace: true });
    }

    return (
        <header className="app-header">
            <nav className="navbar" aria-label="Main navigation">
                <Link to="/" className="brand">Focus.</Link>

                <ul className="nav-links">
                    <li>
                        <NavLink to="/" end>Dashboard</NavLink>
                    </li>

                    <li>
                        <NavLink to="/tasks" end>My Tasks</NavLink>
                    </li>

                    {token && (
                        <li>
                            <Link to="/tasks/new" className="button-primary">
                                + Create Task
                            </Link>
                        </li>
                    )}

                    {!token && (
                        <li>
                            <NavLink to="/login">Login</NavLink>
                        </li>
                    )}

                    {token && (
                        <li>
                            <button
                                type="button"
                                className="button-secondary"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                        </li>
                    )}

                </ul>
            </nav>
        </header>
    );
}

export default Navbar;
