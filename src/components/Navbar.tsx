import { Link } from "react-router-dom";

function Navbar() {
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
                    <li>
                        <Link to="/tasks/new">Create Task</Link>
                    </li>
                    <li>
                        <Link to="/login">Login</Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
}

export default Navbar;