import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import TaskForm from "../components/TaskForm";
import type { TaskInput } from "../types/Task";
import { useTaskStore } from "../stores/taskStore";
import { useNotificationStore } from "../stores/notificationStore";

function EditTaskPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const tasks = useTaskStore((state) => state.tasks);
    const status = useTaskStore((state) => state.status);
    const error = useTaskStore((state) => state.error);
    const loadTasks = useTaskStore((state) => state.loadTasks);
    const updateTask = useTaskStore((state) => state.updateTask);
    const showNotification = useNotificationStore(
        (state) => state.showNotification
    );

    const [submitError, setSubmitError] = useState("");

    useEffect(() => {
        loadTasks();
    }, [loadTasks]);

    const task = tasks.find((task) => task.id === Number(id));

    function handleUpdateTask(values: TaskInput) {
    setSubmitError("");

    try {
        updateTask(Number(id), values);

        showNotification(
            "Task updated successfully."
        );

        navigate(`/tasks/${id}`);
    } catch {
        setSubmitError(
            "Failed to update task. Please try again."
        );
    }
}

    return (
        <div className="task-form-page">
            <h1>Edit Task</h1>

            {(status === "idle" || status === "loading") && (
                <p role="status">Loading task...</p>
            )}

            {status === "error" && (
                <p role="alert">{error}</p>
            )}

            {submitError && (
                <p role="alert">{submitError}</p>
            )}

            {status === "success" && !task && (
                <p>Task not found.</p>
            )}

            {status === "success" && task && (
                <TaskForm
                    key={task.id}
                    initialValues={{
                        title: task.title,
                        description: task.description,
                        category: task.category,
                        priority: task.priority,
                        status: task.status,
                        dueDate: task.dueDate
                    }}
                    submitLabel="Save Changes"
                    onSubmit={handleUpdateTask}
                />
            )}

            <Link to="/tasks" className="button-secondary">Cancel</Link>
        </div>
    );
}

export default EditTaskPage;
