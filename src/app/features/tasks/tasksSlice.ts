
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type Task = {
    id: number;
    text: string;
    done: boolean;
};

const initialState: Task[] = [];

const tasksSlice = createSlice({
    name: "tasks",
    initialState,

    reducers: {
        addTask: (state, action: PayloadAction<string>) => {
            state.push({
                id: Date.now(),
                text: action.payload,
                done: false,
            });
        },

        deleteTask: (state, action: PayloadAction<number>) => {
            return state.filter(
                (task) => task.id !== action.payload
            );
        },

        toggleTask: (state, action: PayloadAction<number>) => {
            const task = state.find(
                (task) => task.id === action.payload
            );

            if (task) {
                task.done = !task.done;
            }
        },

        editTask: (
            state,
            action: PayloadAction<{ id: number; text: string }>
        ) => {
            const task = state.find(
                (task) => task.id === action.payload.id
            );

            if (task) {
                task.text = action.payload.text;
            }
        },

        clearCompleted: (state) => {
            return state.filter((task) => !task.done);
        },
    },
});

export const {
    addTask,
    deleteTask,
    toggleTask,
    editTask,
    clearCompleted,
} = tasksSlice.actions;

export default tasksSlice.reducer;
