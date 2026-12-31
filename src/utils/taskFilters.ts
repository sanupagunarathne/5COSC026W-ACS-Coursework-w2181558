import type { Task } from "../types/Task";

export function filterTasks(
    tasks: Task[],
    search: string,
    status: string,
    priority: string,
    category: string
): Task[] {

    const searchText = search.trim().toLowerCase();

    return tasks.filter((task) => {

        const matchesSearch =
            task.title.toLowerCase().includes(searchText) ||
            task.description.toLowerCase().includes(searchText);

        const matchesStatus =
            status === "All" || task.status === status;

        const matchesPriority =
            priority === "All" || task.priority === priority;

        const matchesCategory =
            category === "All" || task.category === category;

        return (
            matchesSearch &&
            matchesStatus &&
            matchesPriority &&
            matchesCategory
        );
    });
}