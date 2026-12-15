import type { TaskInput } from "../types/Task";

export interface TaskErrors {
    title: string;
    description: string;
    dueDate: string;
}

export function validateTask(values: TaskInput): TaskErrors {
    const errors: TaskErrors = {
        title: "",
        description: "",
        dueDate: ""
    };

    if (values.title.trim() === "") {
        errors.title = "Title is required.";
    } else if (values.title.trim().length < 3) {
        errors.title = "Title must contain at least 3 characters.";
    } else if (values.title.trim().length > 100) {
        errors.title = "Title cannot exceed 100 characters.";
    }

    if (values.description.trim() === "") {
        errors.description = "Description is required.";
    } else if (values.description.length > 500) {
        errors.description = "Description cannot exceed 500 characters.";
    }

    if (values.dueDate === "") {
        errors.dueDate = "Due date is required.";
    }

    return errors;
}