import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../stores/authStore";

function Navbar() {
    const navigate = useNavigate();

    const token = useAuthStore((state) => state.token);
    const logout = useAuthStore((state) => state.logout);

    function handleLogout() {
        logout();
        navigate("/login", { replace: true });
    }

    return (
        <header>
            <nav aria-label="Main navigation">

                <h2>Focus</h2>

                <ul>
                    <li>
                        <Link to="/">Dashboard</Link>
                    </li>

                    <li>
                        <Link to="/tasks">My Tasks</Link>
                    </li>

                    {token && (
                        <li>
                            <Link to="/tasks/new">
                                Create Task
                            </Link>
                        </li>
                    )}

                    {!token && (
                        <li>
                            <Link to="/login">Login</Link>
                        </li>
                    )}

                    {token && (
                        <li>
                            <button
                                type="button"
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