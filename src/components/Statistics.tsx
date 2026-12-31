
import { memo } from "react";

import { useAppSelector } from "../app/hooks";

import {
    selectTotalTasks,
    selectActiveTasks,
    selectCompletedTasks,
} from "../features/tasks/tasksSelectors";

export const Statistics = memo(function Statistics() {
    const totalTasks = useAppSelector(selectTotalTasks);
    const activeTasks = useAppSelector(selectActiveTasks);
    const completedTasks = useAppSelector(selectCompletedTasks);

    return (
        <div className="stats">
            <div className="stat-card">
                <h3>📋 Всего</h3>
                <span>{totalTasks}</span>
            </div>

            <div className="stat-card">
                <h3>🟢 Активных</h3>
                <span>{activeTasks}</span>
            </div>

            <div className="stat-card">
                <h3>✅ Выполнено</h3>
                <span>{completedTasks}</span>
            </div>
        </div>
    );
});
