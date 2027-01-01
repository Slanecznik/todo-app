
import type { Task } from "./tasksSlice";

export function isTask(value: unknown): value is Task {
    if (typeof value !== "object" || value === null) {
        return false;
    }

    const task = value as Record<string, unknown>;

    return (
        typeof task.id === "number" &&
        Number.isFinite(task.id) &&
        typeof task.text === "string" &&
        typeof task.done === "boolean"
    );
}

export function loadTasks(): Task[] {
    try {
        const savedTasks = localStorage.getItem("tasks");

        if (!savedTasks) {
            return [];
        }

        const parsed: unknown = JSON.parse(savedTasks);

        if (!Array.isArray(parsed)) {
            return [];
        }

        return parsed.filter(isTask);
    } catch {
        return [];
    }
}

export function saveTasks(tasks: Task[]): void {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
