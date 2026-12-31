import type { Task } from "../types/Task";

export function getTaskStatistics(tasks: Task[]) {
    const total = tasks.length;

    const toDo = tasks.filter(
        (task) => task.status === "To Do"
    ).length;

    const inProgress = tasks.filter(
        (task) => task.status === "In Progress"
    ).length;

    const completed = tasks.filter(
        (task) => task.status === "Completed"
    ).length;

    const completionPercentage =
        total === 0
            ? 0
            : Math.round((completed / total) * 100);

    return {
        total,
        toDo,
        inProgress,
        completed,
        completionPercentage
    };
}