import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    filters: {
        search: '',
        status: 'All',
        priority: []
    },
    todoList: [
        {id: 1, name: 'Learn Javascript', complete: false, priority: 'Medium'},
        {id: 2, name: 'Learn Redux', complete: false, priority: 'High'},
        {id: 3, name: 'Learn PHP', complete: true, priority: 'Low'},
    ],
}

const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        addTodo(state, action) {
            state.todoList.push(action.payload)
        },
        filter(state, action) {
            state.filters.search = action.payload
        }
    }
})

export const { addTodo, filter } = todoSlice.actions
export default todoSlice.reducer