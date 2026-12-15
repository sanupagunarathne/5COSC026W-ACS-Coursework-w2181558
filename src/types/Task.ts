export type TaskPriority = "Low" | "Medium" | "High";

export type TaskStatus = "To Do" | "In Progress" | "Completed";

export type TaskCategory = "Academic" | "Work" | "Personal" | "Other";

export interface Task {
    id: number;
    title: string;
    description: string;
    category: TaskCategory;
    priority: TaskPriority;
    status: TaskStatus;
    dueDate: string;
    createdAt: string;
}

export interface TaskInput {
    title: string;
    description: string;
    category: TaskCategory;
    priority: TaskPriority;
    status: TaskStatus;
    dueDate: string;
}