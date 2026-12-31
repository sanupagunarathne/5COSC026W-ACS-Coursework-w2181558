import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Notification from "../components/Notification";

function Layout() {
    return (
        <div className="app-layout">
            <Navbar />

            <main className="main-content">
                <Notification />
                <Outlet />
            </main>
        </div>
    );
}

export default Layout;
