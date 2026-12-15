import { create } from "zustand";
import type { Task } from "../types/Task";
import { getTasks } from "../services/TaskService";

interface TaskState {
    tasks: Task[];
    status: "idle" | "loading" | "success" | "error";
    error: string;
    loadTasks: () => Promise<void>;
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
    }
}));