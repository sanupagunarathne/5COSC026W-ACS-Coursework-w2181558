import { create } from "zustand";
import type { Task, TaskInput } from "../types/Task";
import { getTasks } from "../services/TaskService";

interface TaskState {
    tasks: Task[];
    status: "idle" | "loading" | "success" | "error";
    error: string;
    loadTasks: () => Promise<void>;
    addTask: (values: TaskInput) => number;
    updateTask: (id: number, values: TaskInput) => void;
    deleteTask: (id: number) => void;
}

export const useTaskStore = create<TaskState>((set, get) => ({
    tasks: [],
    status: "idle",
    error: "",

    loadTasks: async () => {
        if (get().status === "loading" || get().status === "success") {
            return;
        }

        set({
            status: "loading",
            error: ""
        });

        try {
            const data = await getTasks();

            set({
                tasks: data,
                status: "success"
            });
        } catch {
            set({
                status: "error",
                error: "Failed to load tasks. Please try again."
            });
        }
    },

    addTask: (values) => {
        if (get().status !== "success") {
            throw new Error("Task data is not ready.");
        }

        const tasks = get().tasks;

        let nextId = 1;

        for (const task of tasks) {
            if (task.id >= nextId) {
                nextId = task.id + 1;
            }
        }

        const newTask: Task = {
            id: nextId,
            ...values,
            createdAt: new Date().toISOString().slice(0, 10)
        };

        set({
            tasks: [...tasks, newTask]
        });

        return nextId;
    },

    updateTask: (id, values) => {
        const tasks = get().tasks;

        const existingTask = tasks.find((task) => task.id === id);

        if (!existingTask) {
            throw new Error("Task not found.");
        }

        const updatedTasks = tasks.map((task) => {
            if (task.id === id) {
                return {
                    ...task,
                    ...values
                };
            }

            return task;
        });

        set({
            tasks: updatedTasks
        });
    },

    deleteTask: (id) => {
        const tasks = get().tasks;

        const existingTask = tasks.find((task) => task.id === id);

        if (!existingTask) {
            throw new Error("Task not found.");
        }

        const remainingTasks = tasks.filter((task) => task.id !== id);

        set({
            tasks: remainingTasks
        });
    }
}));