import { HashRouter, Routes, Route } from "react-router-dom";

import Layout from "./layout/Layout";
import ProtectedRoute from "./routes/ProtectedRoute";

import DashboardPage from "./pages/DashboardPage";
import TaskListPage from "./pages/TaskListPage";
import TaskDetailsPage from "./pages/TaskDetailsPage";
import CreateTaskPage from "./pages/CreateTaskPage";
import EditTaskPage from "./pages/EditTaskPage";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";
import "./App.css";

function App() {
    return (
        <HashRouter>
            <Routes>
                <Route element={<Layout />}>

                    <Route
                        path="/"
                        element={<DashboardPage />}
                    />

                    <Route
                        path="/tasks"
                        element={<TaskListPage />}
                    />

                    <Route
                        path="/tasks/:id"
                        element={<TaskDetailsPage />}
                    />

                    <Route
                        path="/login"
                        element={<LoginPage />}
                    />

                    <Route element={<ProtectedRoute />}>

                        <Route
                            path="/tasks/new"
                            element={<CreateTaskPage />}
                        />

                        <Route
                            path="/tasks/:id/edit"
                            element={<EditTaskPage />}
                        />

                    </Route>

                    <Route
                        path="*"
                        element={<NotFoundPage />}
                    />

                </Route>
            </Routes>
        </HashRouter>
    );
}

export default App;
