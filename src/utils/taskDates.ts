import type { Task } from "../types/Task";

export function isTaskOverdue(task: Task): boolean {
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const dueDate = new Date(
        task.dueDate + "T00:00:00"
    );

    return (
        task.status !== "Completed" &&
        dueDate < today
    );
}