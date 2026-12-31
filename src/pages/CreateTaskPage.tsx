import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import TaskForm from "../components/TaskForm";
import type { TaskInput } from "../types/Task";
import { useTaskStore } from "../stores/taskStore";
import { useNotificationStore } from "../stores/notificationStore";

const initialValues: TaskInput = {
    title: "",
    description: "",
    category: "Personal",
    priority: "Medium",
    status: "To Do",
    dueDate: ""
};

function CreateTaskPage() {
    const navigate = useNavigate();

    const status = useTaskStore((state) => state.status);
    const error = useTaskStore((state) => state.error);
    const loadTasks = useTaskStore((state) => state.loadTasks);
    const addTask = useTaskStore((state) => state.addTask);
    const showNotification = useNotificationStore(
        (state) => state.showNotification
    );

    const [submitError, setSubmitError] = useState("");

    useEffect(() => {
        loadTasks();
    }, [loadTasks]);

    function handleCreateTask(values: TaskInput) {
    setSubmitError("");

    try {
        const newId = addTask(values);

        showNotification(
            "Task created successfully."
        );

        navigate(`/tasks/${newId}`);
    } catch {
        setSubmitError(
            "Failed to create task. Please try again."
        );
    }
}

    return (
        <div className="task-form-page">
            <h1>Create Task</h1>

            {(status === "idle" || status === "loading") && (
                <p role="status">Loading tasks...</p>
            )}

            {status === "error" && (
                <p role="alert">{error}</p>
            )}

            {submitError && (
                <p role="alert">{submitError}</p>
            )}

            {status === "success" && (
                <TaskForm
                    initialValues={initialValues}
                    submitLabel="Create Task"
                    onSubmit={handleCreateTask}
                />
            )}

            <p>
                Changes are temporary and will be lost when
                the page is refreshed.
            </p>

            <Link to="/tasks" className="button-secondary">Cancel</Link>
        </div>
    );
}

export default CreateTaskPage;
