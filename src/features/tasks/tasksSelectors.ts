
import { createSelector } from "@reduxjs/toolkit";

import type { RootState } from "../../app/store";

export const selectTasks = (state: RootState) => state.tasks;

export const selectTotalTasks = createSelector(
    [selectTasks],
    (tasks) => tasks.length
);

export const selectActiveTasks = createSelector(
    [selectTasks],
    (tasks) => tasks.filter((task) => !task.done).length
);

export const selectCompletedTasks = createSelector(
    [selectTasks],
    (tasks) => tasks.filter((task) => task.done).length
);
