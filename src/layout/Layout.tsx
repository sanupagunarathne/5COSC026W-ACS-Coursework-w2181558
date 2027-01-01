import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Notification from "../components/Notification";

function Layout() {
    function handleSkipNavigation() {
        document.getElementById("main-content")?.focus();
    }

    return (
        <div className="app-layout">
            <button
                type="button"
                className="skip-link"
                onClick={handleSkipNavigation}
            >
                Skip to main content
            </button>

            <Navbar />

            <main
                id="main-content"
                className="main-content"
                tabIndex={-1}
            >
                <Notification />
                <Outlet />
            </main>
        </div>
    );
}

export default Layout;