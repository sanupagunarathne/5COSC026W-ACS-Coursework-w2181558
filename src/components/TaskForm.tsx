import { useState } from "react";
import type { FormEvent } from "react";

import type {
    TaskInput,
    TaskCategory,
    TaskPriority,
    TaskStatus
} from "../types/Task";

import { validateTask } from "../utils/taskValidation";

interface TaskFormProps {
    initialValues: TaskInput;
    submitLabel: string;
    onSubmit: (values: TaskInput) => void;
}

function TaskForm({
    initialValues,
    submitLabel,
    onSubmit
}: TaskFormProps) {

    const [values, setValues] = useState<TaskInput>(initialValues);

    const [touched, setTouched] = useState({
        title: false,
        description: false,
        dueDate: false
    });

    const errors = validateTask(values);

    const isValid =
        errors.title === "" &&
        errors.description === "" &&
        errors.dueDate === "";

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!isValid) {
            return;
        }

        onSubmit({
            ...values,
            title: values.title.trim(),
            description: values.description.trim()
        });
    }

    return (
        <form onSubmit={handleSubmit} noValidate>

            <div>
                <label htmlFor="title">
                    Title{" "}
                    <span className="required-indicator">
                        (required)
                    </span>
                </label>

                <input
                    id="title"
                    type="text"
                    value={values.title}
                    onChange={(event) =>
                        setValues({
                            ...values,
                            title: event.target.value
                        })
                    }
                    onBlur={() =>
                        setTouched({
                            ...touched,
                            title: true
                        })
                    }
                    required
                    aria-invalid={touched.title && !!errors.title}
                    aria-describedby="title-error"
                />

                <p id="title-error" className="field-error">
                    {touched.title && errors.title}
                </p>
            </div>

            <div>
                <label htmlFor="description">
                    Description{" "}
                    <span className="required-indicator">
                        (required)
                    </span>
                </label>

                <textarea
                    id="description"
                    value={values.description}
                    onChange={(event) =>
                        setValues({
                            ...values,
                            description: event.target.value
                        })
                    }
                    onBlur={() =>
                        setTouched({
                            ...touched,
                            description: true
                        })
                    }
                    required
                    aria-invalid={
                        touched.description && !!errors.description
                    }
                    aria-describedby="description-error"
                />

                <p id="description-error" className="field-error">
                    {touched.description && errors.description}
                </p>
            </div>

            <div>
                <label htmlFor="category">Category</label>

                <select
                    id="category"
                    value={values.category}
                    onChange={(event) =>
                        setValues({
                            ...values,
                            category: event.target.value as TaskCategory
                        })
                    }
                >
                    <option value="Academic">Academic</option>
                    <option value="Work">Work</option>
                    <option value="Personal">Personal</option>
                    <option value="Other">Other</option>
                </select>
            </div>

            <div>
                <label htmlFor="priority">Priority</label>

                <select
                    id="priority"
                    value={values.priority}
                    onChange={(event) =>
                        setValues({
                            ...values,
                            priority: event.target.value as TaskPriority
                        })
                    }
                >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>
            </div>

            <div>
                <label htmlFor="status">Status</label>

                <select
                    id="status"
                    value={values.status}
                    onChange={(event) =>
                        setValues({
                            ...values,
                            status: event.target.value as TaskStatus
                        })
                    }
                >
                    <option value="To Do">To Do</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                </select>
            </div>

            <div>
                <label htmlFor="dueDate">
                    Due Date{" "}
                    <span className="required-indicator">
                        (required)
                    </span>
                </label>

                <input
                    id="dueDate"
                    type="date"
                    value={values.dueDate}
                    onChange={(event) =>
                        setValues({
                            ...values,
                            dueDate: event.target.value
                        })
                    }
                    onBlur={() =>
                        setTouched({
                            ...touched,
                            dueDate: true
                        })
                    }
                    required
                    aria-invalid={touched.dueDate && !!errors.dueDate}
                    aria-describedby="dueDate-error"
                />

                <p id="dueDate-error" className="field-error">
                    {touched.dueDate && errors.dueDate}
                </p>
            </div>

            <button type="submit" disabled={!isValid}>
                {submitLabel}
            </button>

        </form>
    );
}

export default TaskForm;
